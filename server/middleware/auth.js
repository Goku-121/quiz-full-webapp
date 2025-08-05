import jwt from 'jsonwebtoken';

const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Invalid or missing authorization header' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.isAdmin) {
      return res.status(403).json({ message: 'Access denied. Not an admin' });
    }

    req.admin = decoded; // decoded contains id, isAdmin, etc.
    next();
  } catch (error) {
    console.error('JWT Error:', error.message);
    return res.status(401).json({
      message: 'Invalid token',
      error: error.message,
    });
  }
};

export default verifyAdmin;
