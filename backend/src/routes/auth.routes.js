const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/auth.controller");
const verifyToken = require("../middlewares/verifyToken");

router.post("/register", register);
router.post("/login", login);

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Ruta protegida funcionando",
    user: req.user
  });
});

module.exports = router;