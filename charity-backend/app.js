const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3001",   // או 5173 אם Vite
    methods: "GET,POST",
    credentials: true
}));

// ROUTES
const authRoutes = require("./routes/auth");
const searchRoutes = require('./routes/search');

// ← הייבואים החדשים
const charityRoutes = require("./routes/charities");
const itemRoutes = require("./routes/items");

// USE ROUTES
app.use("/api", authRoutes);
app.use("/api", searchRoutes);

// ← הנתיבים החדשים בפועל
app.use("/api/charities", charityRoutes);
app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
