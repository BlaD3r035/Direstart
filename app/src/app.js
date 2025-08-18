import express from 'express'
import session from 'express-session'
import dotenv from 'dotenv'
import sConfig from './config/session.js'
import corsMiddleware from './config/cors.js'
dotenv.config()

const app = express()
//Middlewares
app.use(corsMiddleware)
app.use(session(sConfig))


export default app

