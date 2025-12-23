const { Pool } = require("pg");
require("dotenv").config();

// שים כאן את הכתובת המלאה עם הסיסמה האמיתית שלך במקום process.env.DATABASE_URL
// שים לב: זה רק לבדיקה! אל תשאיר את זה ככה קבוע.
const connectionString = "postgres://postgres.bzueveenvrofiksrpzlmu:Kahlon0526703363@aws-1-ap-south-1.pooler.supabase.com:5432/postgres";

console.log("Testing specific connection string...");

const pool = new Pool({
  connectionString: connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

// --- בדיקת חיבור ---
pool.connect((err, client, release) => {
  if (err) {
    // זה ידפיס לנו בדיוק למה הוא לא מתחבר
    return console.error('CONNECTION ERROR DETAILS:', err);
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