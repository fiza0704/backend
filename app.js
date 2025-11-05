// Import Express framework
const express = require("express");

// Create an Express application
const app = express();

// Define a port
const PORT = 3000;

// Example RESTful GET endpoint
app.get("/api/users", (req, res) => {
  // Sample data (in a real app this could come from a database)
  const users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" }
  ];

  // Send JSON response
  res.json(users);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
