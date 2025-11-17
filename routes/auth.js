const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { PrismaClient } = require("@prisma/client");

const router = express.Router();
const prisma = new PrismaClient();

// ------------------ REGISTER ------------------



router.get("/register", (req, res) => {
  res.render("register",{ error: null} );
});

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
const existingUser = await prisma.user.findUnique({
  where: { email }
});

if (existingUser) {
  return res.render("register", { error: "இந்த Email ஏற்கனவே பயன்படுத்தப்பட்டுள்ளது" });
} 
  try {
    // check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.render("register", { error: "Email already exists" });
      
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: { email, password: hashedPassword }
    });

    res.redirect("/login");
  } catch (error) {
    console.error(error);
    res.render("register", { error: "Server error" });
  }
});

// ------------------ LOGIN ------------------
router.get("/login", (req, res) => {
  res.render("login");
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.render("login", { error: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("login", { error: "Invalid email or password" });
    }

    // generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, "YOUR_SECRET_KEY", { expiresIn: "1h" });

    // send token as cookie
    res.cookie("token", token, { httpOnly: true });

    res.redirect("/tenants");
  } catch (error) {
    console.error(error);
    res.render("login", { error: "Server error" });
  }
});

module.exports = router;
