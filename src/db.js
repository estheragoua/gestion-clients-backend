const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",      // à adapter
  password: "motdepassefort",// à adapter
  database: "gestion_clients", // on va créer cette base
});

module.exports = pool;
