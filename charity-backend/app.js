const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

const searchRoutes = require('./routes/search');
app.use('/api', searchRoutes);

const itemsRoutes = require('./routes/items');
app.use('/api/items', itemsRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
