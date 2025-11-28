const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());

// Import routes
const routeAppareil = require('./backend/routes/appareil.route');

// Routes API
app.use("/api/appareils", routeAppareil);

// Serve static files from frontend build
app.use(express.static(path.join(__dirname, "backend/public/browser")));

// Fallback to index.html for SPA routing
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "backend/public/browser/index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}...`);
});
