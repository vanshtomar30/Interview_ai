const express = require("express");
const AuthController = require("../controllers/auth.controller");

const AuthRouter = express.Router();
// const { Router } = require('express');  // this code refrance we can use both code..
// const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */

AuthRouter.post("/register", AuthController.registerUserController);

/**
 * @route POST /api/auth/login
 * @desc Login user with email and password
 * @access Public
 */

AuthRouter.post("/login", AuthController.loginUserController)


AuthRouter.get("/test", (req, res) => {
  res.json({ message: "Auth route is working" });
});



module.exports = AuthRouter;
