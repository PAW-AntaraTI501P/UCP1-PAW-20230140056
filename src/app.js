const express = require("express");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
const bookRoutes = require("./routes/bookRoutes");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // pakai "public" di dalam root project

// EJS + Layouts
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/main"); // default layout

// Routes
app.use("/books", bookRoutes);
app.get("/", (req, res) => {
  res.redirect("/books");
});

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
