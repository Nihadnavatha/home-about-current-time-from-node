
const http = require("http");
const PORT = 3000;


function getCurrentTime() {
  return new Date().toLocaleTimeString();
}

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/home") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Node server");
  }

  else if (url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is a basic Node.js server built without Express");
  }

  else if (url === "/time") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Current Time: " + getCurrentTime());
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Route Not Found");
  }
});


server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
