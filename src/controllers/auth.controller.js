const User = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name | !email | !password) {
      return res.status(400).json({ message: "All Field Required " })
    }

    //checked for existing user 
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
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
      return res.status(400).json({ message: "All Field Required " })
    }
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ message: "Invalid User credientails" })
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid User credientails" })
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