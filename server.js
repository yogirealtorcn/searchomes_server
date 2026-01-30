// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Simple /send endpoint
app.post("/send", (req, res) => {
  console.log("✅ Received at /send:", req.body);
  res.json({ message: "Data received successfully!", data: req.body });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
