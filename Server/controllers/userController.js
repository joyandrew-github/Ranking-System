const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { prisma } = require('../config/db.js');
const nodemailer = require('nodemailer');
const { AppError } = require('../utils/errorHandler');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  await transporter.sendMail({ from: process.env.NODEMAILER_USER, to, subject, html });
};

const otpEmailTemplate = (otp) => `
  <h1>College Ranking System</h1>
  <p>Your OTP for password reset is: <strong>${otp}</strong></p>
  <p>This OTP is valid for 15 minutes.</p>
`;

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

const register = async (req, res, next) => {
  try {
    const { username, firstname, lastname, email, password, institutionType } = req.body;

    // Allow either a combined username or separate firstname/lastname
    const trimmedFirstName = (firstname || '').trim();
    const trimmedLastName = (lastname || '').trim();
    const computedUsername = (username && username.trim()) || `${trimmedFirstName} ${trimmedLastName}`.trim();

    if (!computedUsername || !email || !password) {
      throw new AppError('Username (or first and last name), email, and password are required', 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new AppError('Invalid email format', 400);
    }
    if (password.length < 6) {
      throw new AppError('Password must be at least 6 characters', 400);
    }
    if (institutionType && !['ENGINEERING', 'ARTS_SCIENCE'].includes(institutionType)) {
      throw new AppError('Institution type must be ENGINEERING or ARTS_SCIENCE', 400);
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw new AppError('Email already registered', 400);
    }
    const existingUsername = await prisma.user.findUnique({ where: { username: computedUsername } });
    if (existingUsername) {
      throw new AppError('Username already taken', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username: computedUsername,
        email,
        password: hashedPassword,
        institutionType,
        isVerified: false,
      },
    });

    const otp = generateOTP();
    await prisma.user.update({
      where: { id: user.id },
      data: { otp: otp, otpExpiry: new Date(Date.now() + 15 * 60 * 1000) },
    });

    const emailContent = otpEmailTemplate(otp);
    await sendEmail({
      to: email,
      subject: 'College Ranking System - OTP Verification',
      html: emailContent,
    });

    res.status(201).json({
      status: 'success',
      message: 'OTP sent to email. Please verify to complete registration.',
      userId: user.id,
    });
  } catch (error) {
    next(error);
  }
};

const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      throw new AppError('Email and OTP are required', 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new AppError('Invalid email format', 400);
    }
    if (!/^\d{6}$/.test(otp)) {
      throw new AppError('OTP must be a 6-digit number', 400);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.otp !== otp || new Date() > user.otpExpiry) {
      throw new AppError('Invalid or expired OTP', 400);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { isVerified: true, otp: null, otpExpiry: null },
    });

    res.status(200).json({
      status: 'success',
      message: 'Email verified successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Email and password are required', 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new AppError('Invalid email format', 400);
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, password: true, role: true, isVerified: true },
    });

    if (!user || !user.isVerified) {
      throw new AppError('User not found or not verified', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      status: 'success',
      token,
    });
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new AppError('Email is required', 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new AppError('Invalid email format', 400);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new AppError('User not found', 404);
    }

    const otp = generateOTP();
    await prisma.user.update({
      where: { id: user.id },
      data: { otp: otp, otpExpiry: new Date(Date.now() + 15 * 60 * 1000) },
    });

    const emailContent = otpEmailTemplate(otp);
    await sendEmail({
      to: email,
      subject: 'College Ranking System - Password Reset OTP',
      html: emailContent,
    });

    res.status(200).json({
      status: 'success',
      message: 'OTP sent to email for password reset.',
    });
  } catch (error) {
    next(error);
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      throw new AppError('Email, OTP, and new password are required', 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new AppError('Invalid email format', 400);
    }
    if (!/^\d{6}$/.test(otp)) {
      throw new AppError('OTP must be a 6-digit number', 400);
    }
    if (newPassword.length < 6) {
      throw new AppError('New password must be at least 6 characters', 400);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.otp !== otp || new Date() > user.otpExpiry) {
      throw new AppError('Invalid or expired OTP', 400);
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword, otp: null, otpExpiry: null },
    });

    res.status(200).json({
      status: 'success',
      message: 'Password updated successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, verifyOtp, login, forgotPassword, updatePassword };