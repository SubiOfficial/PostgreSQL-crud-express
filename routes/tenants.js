const express = require('express');
const router = express.Router();
const auth = require("../middleware/auth.js")
// Get prisma instance from app.js
function getPrisma(req) {
  return req.app.locals.prisma;
}

// ------------------ LIST TENANTS ------------------
router.get("/", async (req, res) => {
  const prisma = getPrisma(req);
  const tenants = await prisma.tenant.findMany();
  res.render("tenants", { tenants });
});

// ------------------ CREATE FORM ------------------
router.get("/new", (req, res) => {
  
  res.render("tenant_new");
});

// ------------------ CREATE ACTION ------------------
router.post("/new", async (req, res) => {
  try {
    const prisma = getPrisma(req);
    const { name, unit, contactPerson, phone, address, rentAmount } = req.body;

    await prisma.tenant.create({
      data: {
        name,
        unit,
        contactPerson,
        phone,
        address,
        rentAmount: Number(rentAmount)
      },
    });

    res.redirect("/tenants");
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).send("Error creating tenant");
  }
});

// ------------------ VIEW TENANT ------------------
router.get("/:id", async (req, res) => {
  const prisma = getPrisma(req);
  const tenant = await prisma.tenant.findUnique({
    where: { id: Number(req.params.id) },
  });

  if (!tenant) return res.status(404).send("Tenant not found");

  res.render("tenant_view", { tenant });
});

// ------------------ EDIT FORM ------------------
router.get("/:id/edit", async (req, res) => {
  const prisma = getPrisma(req);
  const tenant = await prisma.tenant.findUnique({
    where: { id: Number(req.params.id) },
  });

  res.render("tenant_edit", { tenant });
});

// ------------------ UPDATE ACTION ------------------
router.post("/:id/edit", async (req, res) => {
  try {
    const prisma = getPrisma(req);

    const { name, unit, contactPerson, phone, address, rentAmount } = req.body;

    await prisma.tenant.update({
      where: { id: Number(req.params.id) },
      data: {
        name,
        unit,
        contactPerson,
        phone,
        address,
        rentAmount: Number(rentAmount)
      },
    });

    res.redirect("/tenants");
  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).send("Error updating tenant");
  }
});

router.post('/:id/delete', auth, async (req, res) => {
  try {
    const prisma = getPrisma(req);
    const id = parseInt(req.params.id); // string → number

    await prisma.tenant.delete({ where: { id } });

    res.redirect('/tenants');
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});




module.exports = router;
