const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/users");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);

app.listen(8000, () => {
    console.log("Server running on port 8000");
});