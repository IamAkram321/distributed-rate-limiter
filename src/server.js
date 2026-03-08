import express from "express";
import apiRoutes from "./routes/apiRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Rate Limiter API Running");
});

// use routes module
app.use("/api", apiRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});