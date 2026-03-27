import htttp from "http";
// import { requestHandler } from "./routes.js";

const server = htttp.createServer((request, res) => {
  console.log(request.url);

  const url = request.url;

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<!DOCTYPE html>");
    res.write('<html lang="en">');
    res.write('<head><meta charset="UTF-8"><title>Hello</title></head>');
    res.write("<body>");
    res.write("<h1>Welcome to the Home Page</h1>");
    res.write('<form action="/create-user" method="POST">');
    res.write("<input type='text' name='username' />");
    res.write('<button type="submit">Submit</button>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
