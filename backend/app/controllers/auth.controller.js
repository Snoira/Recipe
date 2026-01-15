import bcrypt from 'bcrypt';
import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';

function generateTokens(user) {
  const accessToken = jwt.sign(
    { id: user._id },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '1h' }
  );
  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: '1d' }
  );
  return {
    accessToken,
    refreshToken,
  };
}

const accessTokenProperties = {
  httpOnly: true,
  maxAge: 15 * 60 * 1000, // 15 minutes
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'Strict',
};
const refreshTokenProperties = {
  httpOnly: true,
  maxAge: 24 * 3600 * 1000, // 24 hours
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'Strict',
};

export async function loginUser(req, res) {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const tokens = generateTokens(user);

    const safeUser = {
      _id: user._id,
      email: user.email,
      username: user.username,
    };

    res.cookie('accessToken', tokens.accessToken, accessTokenProperties);
    res.cookie('refreshToken', tokens.refreshToken, refreshTokenProperties);
    return res.status(200).json(safeUser);
  } catch (error) {
    console.log('Error logging in user: ', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
