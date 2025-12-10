const express = require("express");
const cors = require("cors");
const clientsRoutes = require("./clients.routes");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API gestion clients en ligne");
});

app.use("/api/clients", clientsRoutes);

app.listen(PORT, () => {
  console.log(`Serveur backend démarré sur http://localhost:${PORT}`);
});
