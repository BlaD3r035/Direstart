import {Router} from 'express'
import AuthController from '../controlers/authControler.js'
import UserController from '../controlers/userControler.js'
import AuthMiddlewares from '../middlewares/authMiddlewares.js'
const router = Router()
// auth routes
router.post('/login', AuthController.login)
router.post('/logout', AuthMiddlewares.IsAuthenticated, AuthController.logout)
//manipulate user information routes
router.post('/register',UserController.register)
export default router 