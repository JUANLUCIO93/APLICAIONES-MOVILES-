const oracledb = require('oracledb');
require('dotenv').config();

async function conectar() {
  try {
    const conn = await oracledb.getConnection({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectString: process.env.ORACLE_CONNECT_STRING
    });

    console.log("✅ CONECTADO A ORACLE XE");
    await conn.close();

  } catch (err) {
    console.error("❌ ERROR:", err.message);
  }
}

conectar();