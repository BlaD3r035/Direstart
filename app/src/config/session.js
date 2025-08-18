import dotenv from 'dotenv'
dotenv.config()
const sessionConfig = {
    secret: process.env.C_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:1000 *60*60*24,
        secure: process.env.ENVIRONMENT === 'production',
        httpOnly:true,
        sameSite: process.env.ENVIRONMENT === 'production' ? 'none' : 'lax'
    }
}
export default sessionConfig