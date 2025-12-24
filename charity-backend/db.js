const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  // Only use SSL for remote databases (like Supabase), not for localhost
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});

// השארתי את בדיקת החיבור כדי שתוכל לראות בלוגים שזה עובד
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  client.query('SELECT NOW()', (err, result) => {
    release();
    if (err) {
      return console.error('Error executing query', err.stack);
    }
    console.log("Connected to Database Successfully!", result.rows);
  });
});

module.exports = pool;