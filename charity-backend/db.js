const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({

  connectionString: process.env.DATABASE_URL,

  ssl: {
    rejectUnauthorized: false,
  },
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