
const pool = require("./db");

// GET /api/clients
async function getClients(req, res) {
  try {
    const result = await pool.query("SELECT * FROM clients ORDER BY id");
    return res.json(result.rows);
  } catch (error) {
    console.error("Erreur liste clients :", error);
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de la récupération des clients" });
  }
}

// POST /api/clients
async function createClient(req, res) {
  const { nom, email } = req.body;

  if (!nom || !email) {
    return res.status(400).json({ error: "nom et email sont obligatoires" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO clients (nom, email) VALUES ($1, $2) RETURNING *",
      [nom, email]
    );
    const client = result.rows[0];
    return res.status(201).json(client);
  } catch (error) {
    console.error("Erreur création client :", error);
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de la création du client" });
  }
}

async function deleteClient(req, res) {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM clients WHERE id = $1", [id]);
    return res.sendStatus(204);
  } catch (error) {
    console.error("Erreur suppression client :", error);
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de la suppression du client" });
  }
}

async function updateClient(req, res) {
  const { id } = req.params;
  const { nom, email } = req.body;

  if (!nom || !email) {
    return res.status(400).json({ error: "nom et email sont obligatoires" });
  }

  try {
    const result = await pool.query(
      "UPDATE clients SET nom = $1, email = $2 WHERE id = $3 RETURNING *",
      [nom, email, id]
    );

    const client = result.rows[0];
    return res.json(client);
  } catch (error) {
    console.error("Erreur mise à jour client :", error);
    return res
      .status(500)
      .json({ error: "Erreur serveur lors de la mise à jour du client" });
  }
}


module.exports = {
  getClients,
  createClient,
  deleteClient,
  updateClient,
};

