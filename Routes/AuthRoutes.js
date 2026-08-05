const express = require('express');
const AuthController = require('../Controllers/AuthController.js')
const Middleware = require('../Middleware/AuthMiddleware.js')
const AuthRouter = express.Router();




AuthRouter.post('/register',Middleware.RegisterMiddleware, AuthController.Register)
AuthRouter.post('/login',Middleware.LoginMiddleware, AuthController.Login)


module.exports = AuthRouter