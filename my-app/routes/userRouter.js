const express = require("express");
const router = express.Router();

// import controllers
const userController = require("../controllers/userController");

//route
router.get("/", userController.getAllUser);
router.post("/register", userController.registerUser);

module.exports = router;
