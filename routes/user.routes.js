import { signup, login } from "../controllers/user.controller.js";
import express from "express"
import {authUser} from "../middlewares/authUser.js"

const router = express.Router()

router.post("/register", signup)
router.post("/login", login)

export default router