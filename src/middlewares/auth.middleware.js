const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  const authHeader = req.header.authorization

  if (!authHeader || !authHeader.startWith("Bearer ")) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  try {
    const token = authHeader.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
  } catch (error) {
    return res.status(401).json({ message: 'Token Expired' })
  }
}
module.exports = authMiddleware;