import users from "./users.js";

export function requestHandler(req, res) {
  const url = req.url;
  const method = req.method;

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

  if (url === "/create-user" && method === "POST") {
    const body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      const params = new URLSearchParams(parsedBody);
      const username = params.get("username");

      console.log(`Received username: ${username}`);

      users.push({ name: username });
      res.writeHead(302, { Location: "/users" });
      return res.end();
    });
  }

  if (url === "/users") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<!DOCTYPE html>");
    res.write('<html lang="en">');
    res.write('<head><meta charset="UTF-8"><title>Users List</title></head>');
    res.write("<body>");

    res.write("<h1>Users List</h1>");
    res.write("<ul>");

    users.forEach((user) => {
      res.write(`<li>${user.name}</li>`);
    });

    res.write("</ul>");

    res.write("</body>");
    res.write("</html>");
    return res.end();
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
}
