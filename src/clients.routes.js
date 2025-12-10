const express = require("express");
const {
  getClients,
  createClient,
  deleteClient,
  updateClient,
} = require("./clients.controller");

const router = express.Router();

// GET /api/clients
router.get("/", getClients);

// POST /api/clients
router.post("/", createClient);

// DELETE /api/clients/:id
router.delete("/:id", deleteClient);

// PUT /api/clients/:id
router.put("/:id", updateClient);

module.exports = router;
