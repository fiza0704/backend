// Import the built-in url module
const url = require('url');

// Create a URL string
const myUrl = new URL('https://example.com:8080/path/name?user=sanoobar&id=101#section2');

// Print the full URL
console.log("Full URL:", myUrl.href);

// Extract parts of the URL
console.log("Protocol:", myUrl.protocol);   // https:
console.log("Host:", myUrl.host);           // example.com:8080
console.log("Hostname:", myUrl.hostname);   // example.com
console.log("Port:", myUrl.port);           // 8080
console.log("Pathname:", myUrl.pathname);   // /path/name
console.log("Search Params:", myUrl.search); // ?user=sanoobar&id=101
console.log("Hash:", myUrl.hash);           // #section2

// Work with query parameters
console.log("User Param:", myUrl.searchParams.get('user')); // sanoobar
console.log("ID Param:", myUrl.searchParams.get('id'));     // 101

// Add a new query parameter
myUrl.searchParams.append('status', 'active');
console.log("Updated URL:", myUrl.toString());
