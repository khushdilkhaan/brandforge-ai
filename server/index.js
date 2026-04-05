const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const generateRoute = require("./routes/generate");
const brandsRoute = require("./routes/brands");

const app = express();
const port = Number(process.env.PORT) || 3001;
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: clientUrl
  })
);
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "BrandForge AI server is running."
  });
});

app.use("/api/generate", generateRoute);
app.use("/api/brands", brandsRoute);

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 500).json({
    message: err.message || "Something went wrong on the server."
  });
});

app.listen(port, () => {
  console.log(`BrandForge AI server running on http://localhost:${port}`);
});
