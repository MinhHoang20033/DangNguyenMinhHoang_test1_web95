const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');

const createApiKey = (user) => {
  const randomString = crypto.randomUUID();
  return `mern-$${user._id}$-$${user.email}$-$${randomString}$`;
};

const register = async (req, res, next) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).json({
        message: 'userName, email and password are required',
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({ message: 'email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: 'Register successfully',
      data: {
        _id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: 'user does not exist' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'password is incorrect' });
    }

    user.apiKey = createApiKey(user);
    await user.save();

    res.json({
      message: 'Login successfully',
      data: {
        _id: user._id,
        userName: user.userName,
        email: user.email,
        apiKey: user.apiKey,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
