require("dotenv").config();

const express = require("express");
const { testConnection } = require("./src/config/db");
const userRoutes = require("./src/routes/userRoutes");
const courseRoutes = require("./src/routes/courseRoutes");
const moduleRoutes = require("./src/routes/moduleRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "DKTE Course Management System API is running",
    modules: ["/api/users", "/api/courses", "/api/modules"]
  });
});

app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/modules", moduleRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await testConnection();
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Could not start server. Check your .env and MySQL server.", error.message);
    process.exit(1);
  }
}

startServer();