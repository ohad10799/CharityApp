const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// --- ראוטים קיימים ---
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

const searchRoutes = require('./routes/search');
app.use('/api', searchRoutes);

// --- הוספה חדשה: ראוטים של מנהל ---
// וודא שיצרת את הקובץ managerRoutes.js בתוך תיקיית routes
const managerRoutes = require('./routes/managerRoutes');
app.use('/api/managers', managerRoutes);
// זה אומר שכל פנייה שמתחילה ב /api/managers תלך לקובץ החדש שבנינו

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});