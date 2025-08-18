import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()

const corsOptions = {
    origin: process.env.CLIENT_BASE_URL || 'http://localhost:5173',
    credentials: true,
    methods:['GET','PUSH','PUT','DELETE','OPTIONS'],
    allowedHeaders:["Content-Type","Authorization"]

}

export default cors(corsOptions);