import UserModel from '../models/userModel.js'
import argon2 from 'argon2'
import ApiError from '../utils/errors/apiError.js'

export default class AuthController {
    
  static async login(req, res, next) {
    try {
      if (!req.body) {
        throw new ApiError("MISSING_FIELDS", { required: ["identifier", "password"] })
      }

      const { identifier, password } = req.body // identifier can be an email or username
      if (!identifier || !password) {
        throw new ApiError("MISSING_FIELDS", { required: ["identifier", "password"] })
      }

      if (typeof identifier !== 'string' || typeof password !== 'string') {
        throw new ApiError("INVALID_TYPE", { fields: ["identifier", "password"] })
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let user;
      if (emailRegex.test(identifier)) {
        user = await UserModel.findByEmail({email:identifier})
      } else {
        user = await UserModel.findByUsername({username:identifier})
      }

      if (!user) {
        throw new ApiError("NOT_FOUND", { resource: "User" })
      }

      const validPassword = await argon2.verify(user.password, password)
      if (!validPassword) {
        throw new ApiError("INVALID_CREDENTIALS")
      }

      req.session.user = {
        id: user.id,
        username: user.username,
        email: user.email
      }

      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      })

    } catch (err) {
      next(err) 
    }
  }

  static async logout(req, res, next) {
    try {
      req.session.destroy((err) => {
        if (err) {
          return next(new ApiError("SERVER_ERROR", { detail: "Error destroying session" }))
        }

        res.clearCookie('connect.sid', {
          path: '/',
          httpOnly: true,
          secure: process.env.ENVIRONMENT === 'production'
        })

        return res.status(200).json({ message: "Logout successful" })
      })
    } catch (err) {
      next(err)
    }
  }
}
