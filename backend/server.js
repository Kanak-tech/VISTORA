require("./db");

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const cartRoutes = require("./routes/cart");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);


app.get("/", (req, res) => {
    res.send("E-commerce Backend Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});