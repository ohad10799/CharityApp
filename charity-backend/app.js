const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3001",   // או 5173 אם Vite
    methods: "GET,POST",
    credentials: true
}));


const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

const searchRoutes = require('./routes/search');
app.use('/api', searchRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
