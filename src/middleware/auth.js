const User = require('../models/User');

const authenticateByApiKey = async (req, res, next) => {
  try {
    const { apiKey } = req.query;

    if (!apiKey) {
      return res.status(401).json({ message: 'apiKey is required' });
    }

    const user = await User.findOne({ apiKey });

    if (!user) {
      return res.status(401).json({ message: 'apiKey is invalid' });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticateByApiKey;
