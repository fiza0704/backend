// Import the built-in http module
const http = require("http");

// Define the hostname and port
const hostname = "127.0.0.1";  // localhost
const port = 3000;

// Create the server
const server = http.createServer((req, res) => {
  // Set response headers
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");

  // Handle different routes
  if (req.url === "/") {
    res.end("Welcome to my Node.js Server!\n");
  } else if (req.url === "/about") {
    res.end("This is the About Page.\n");
  } else if (req.url === "/contact") {
    res.end("Contact us at: contact@example.com\n");
  } else {
    res.statusCode = 404;
    res.end("404 Page Not Found\n");
  }
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
