const crypto = require('crypto');
exports.id = (prefix) => `${prefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
exports.reference = () => `BIMS-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
