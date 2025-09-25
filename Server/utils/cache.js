const NodeCache = require('node-cache');

const myCache = new NodeCache({
  stdTTL: 600, // 10 minutes
  checkperiod: 120, // cleanup every 2 minutes
});

module.exports = myCache;
