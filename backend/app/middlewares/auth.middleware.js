import jwt from 'jsonwebtoken';

export function verifyAccessToken(token) {
  const verifiedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  return verifiedToken;
}

export function authMiddleware(req, res, next) {
  try {
    const cookie = req.cookies.accessToken;
    const verifiedToken = verifyAccessToken(cookie);
    req.userId = verifiedToken.id;

    return next();
  } catch (error) {
    console.log('Auth middleware error: ', error);
    return res.status(401).json({
      message: 'User not authorized',
    });
  }
}
