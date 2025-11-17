const express = require('express');
const session = require('express-session');
const { PrismaClient } = require('@prisma/client');
const tenantsRouter = require('./routes/tenants');
const authRoutes = require("./routes/auth");        // login & register


const app = express();
const prisma = new PrismaClient();

// Middleware to allow EJS to access user info
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(session({
  secret: process.env.SESSION_SECRET || "dev_secret",
  resave: false,
  saveUninitialized: false
}));

app.locals.prisma = prisma;

// EJS setup
app.set("view engine", "ejs");
app.use(authRoutes);                 // /login & /register

// Mount tenants routes correctly
app.use("/tenants", tenantsRouter);

// Home redirect
app.get("/", (req, res) => {
  res.redirect("/tenants");
});

app.listen(3000, () => console.log("Server running → http://localhost:3000"));
