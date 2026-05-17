const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization token required. Access denied.' });
    }

    const token = authHeader.split(' ')[1];
    const jwtSecret = process.env.JWT_SECRET || 'nodipath_secret_key_123';
    
    jwt.verify(token, jwtSecret, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: 'Invalid or expired authorization token.' });
      }
      
      req.user = decoded;
      next();
    });
  } catch (error) {
    res.status(500).json({ message: 'Server authentication middleware error.', error: error.message });
  }
};
