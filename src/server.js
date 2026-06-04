require("dotenv").config();

const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3000;

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/flags", async (_req, res, next) => {
  try {
    const organizations = await prisma.organization.findMany({
      orderBy: { id: "asc" },
      include: {
        flags: { orderBy: { key: "asc" } },
        settings: { orderBy: { key: "asc" } }
      }
    });

    res.json({ organizations });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
  console.log(`Feature flags listening on port ${port}`);
});
