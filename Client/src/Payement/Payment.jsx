import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react"; // ✅ correct import
import "./Payment.css";

export default function Payment() {
  const [success, setSuccess] = useState(false);

const paymentData = "upi://pay?pa=6374473499@fam&pn=Arjun&am=0&cu=INR";

  const handlePayment = () => {
    setSuccess(true);
  };

  return (
    <div className="payment-container">
      <div className="payment-card">

        {!success ? (
          <>
            <div className="order-summary">
              <h3>Order Summary</h3>
              <p>Product: Premium Subscription</p>
              <p className="amount">Amount: ₹499</p>
            </div>

            <div className="qr-section">
              <p>Scan this QR Code to Pay</p>
              <QRCodeCanvas value={paymentData} size={180} /> {/* ✅ */}
            </div>

            <button onClick={handlePayment} className="pay-button">
              I Have Paid
            </button>
          </>
        ) : (
          <div className="success-message">
            <h3 className="payment-success">Payment Successful</h3>
            <p>Thank you for your purchase!</p>
          </div>
        )}
      </div>
    </div>
  );
}
