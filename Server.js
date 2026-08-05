const express = require("express");
const cors = require("cors");
const connectDB = require("./config/connect_db.js");
const AuthRouter = require("./Routes/AuthRoutes.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(AuthRouter);

// Database Connection
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


// connectDB().then(() => {
//   app.listen(3000, () => {
//     console.log("Server running on port 3000");
//   });
// });

// Export app for Vercel
module.exports = app;