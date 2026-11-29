const express = require("express");

const app = express();

app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
    console.log(req.method, req.url, new Date());
    next();
});

// Import student routes
const studentRoutes = require("./routes/studentRoutes");

// Use student routes
app.use("/students", studentRoutes);

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
