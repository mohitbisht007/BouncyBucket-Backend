import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { User } from "../schemas/user.schema.js"
import dotenv from "dotenv"
dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET

// Signup controller
export const signup = async (req, res) => {
  try {
    const {fullName, username, email, password} = req.body;

    if(!username || !email || !password){
      res.status(200).json({message: "Each Field is Required"})
    }

    const existingUser = await User.findOne({email})
    if(existingUser){
      return res.status(400).json({ message: "User already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = new User({
      fullName: fullName,
      email: email,
      username: username,
      password: hashedPassword
    })

    await newUser.save()

    res.status(201).json({newUser})

  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message })
  }
}

// Login controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" })
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" })
    res.status(200).json({ user, token })
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message })
  }
}

export const editUser = async (req,res) => {
  
}