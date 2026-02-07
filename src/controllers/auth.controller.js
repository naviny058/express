const User = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const AppError = require('../utils/appError')

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name | !email | !password) {
      // return res.status(400).json({ message: "All Field Required " })
      return next(new AppError("All Field Required", 400))
    }

    //checked for existing user 
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return next(new AppError("User already exists", 400))
    }

    const hashPassword = await bcrypt.hash(password, 12)

    const user = await User.create({ name, email, password: hashPassword })

    res.status(201).json({
      message: "user register successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    next(error)
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email | !password) {
      return next(new AppError("All field required", 400))
    }
    const user = await User.findOne({ email })
    if (!user) {
      return next(new AppError("Invalid User credientails", 400))
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return next(new AppError("Invalid User credientails", 400))
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )
    res.status(200).json({ message: "Login successfull", token })
  } catch (error) {
    next(error)
  }
}
module.exports = { register, login }