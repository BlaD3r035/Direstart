import {Router} from 'express'
import AuthControler from '../controlers/AuthControler.js'
const router = Router()

router.post('/login', AuthControler.login())


export default router 