import UserModel from '../models/userModel.js'
import ApiError from '../utils/errors/apiError.js'

export default class UserController {
    static async register(req,res,next){
        try{
                if(!req.body){
                    throw new ApiError("MISSING_FIELDS",{required: ["username", "email", "password", "name", "timezone"],})
                }

                const {username,email,password,name,language,timezone} = req.body
                if(!username || !email || !password || !name ||!timezone){
                    throw new ApiError("MISSING_FIELDS",{required: ["username", "email", "password", "name", "timezone"],})
                }

                if(typeof username !== 'string' || typeof email !== 'string' ||typeof password !== 'string' || typeof name !== 'string' || typeof timezone !== 'string'){
                      throw new ApiError("INVALID_TYPE");

                }

                const createUser = await UserModel.create({username,email,password,name,language,timezone})

                return res.status(201).json({message:"user created successfuly", user:createUser})


        }catch(e){
            next(e) 
          
        }
       

    }
}