import express from 'express'
import session from 'express-session'
import dotenv from 'dotenv'
import sConfig from './config/session.js'
import corsMiddleware from './config/cors.js'
dotenv.config()

import  userRoutes from './routes/userRoutes.js'


const app = express()
//Middlewares
app.use(express.json())
app.use(corsMiddleware)
app.use(session(sConfig))

//Routes
app.use('/v1/auth', userRoutes)


export default app

