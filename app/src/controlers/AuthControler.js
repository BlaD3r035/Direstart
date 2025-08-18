import UserModel from '../models/userModel.js'
import argon2 from 'argon2'

export default class AuthControler {
    
    static async login(req,res){
        try{
            const {identifier, password} = req.body // identifier can be email or username
            if(!identifier || !password){
                return res.status(400).json({error:"No identifier or password provided"})
            }
            if(typeof identifier !== 'string' || typeof password !== 'string'){
                return res.status(400).json({error:"Identifier or password are not a string"})
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            let user;
            if(emailRegex.test(identifier)){
               user = await UserModel.findByEmail(identifier)
            }else{
              user = await UserModel.findByUsername(identifier)
            }
            if(!user){
                return res.status(404).json({error:"User not found"})
            }

            const validPassword = await argon2.verify(user.password , password)
            
            if(!validPassword){
                return res.status(401).json({error:"Invalid password"})
            }

            req.session.user = {
                id: user.id,
                username: user.username,
                email: user.email
            }

        return res.status(200).json({message:"Login Successful", user:{
             id: user.id,
             username: user.username,
             email: user.email
        }})
    }catch(e){
        console.log(`Error trying to login: ${e}`)
        return res.status(500).json({error:"Internal server error"})
    }
  }

  static async logout(req,res){
    try{

    }catch(e){
         console.log(`Error trying to logout: ${e}`)
        return res.status(500).json({error:"Internal server error"})
    }
  }


}