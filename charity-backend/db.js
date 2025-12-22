const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  // אנו משתמשים במשתנה האחד והיחיד שהגדרנו ב-Render
  connectionString: process.env.DATABASE_URL,

  // זה החלק הקריטי שהיה חסר!
  // בלי זה, Supabase דוחה את החיבור שמגיע מ-Render
  ssl: {
    rejectUnauthorized: false,
  },
});

// --- בדיקת חיבור ---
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
// -------------------

module.exports = pool;