import fs from "fs";

export function requestHandler(req, res) {
  const url = req.url;
  const method = req.method;
  console.log(`Request URL: ${url}`);
  console.log(`Request Method: ${method}`);

  if (url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<!DOCTYPE html>");
    res.write('<html lang="en">');
    res.write(
      '<head><meta charset="UTF-8"><title>My First Page</title></head>'
    );
    res.write("<body>");
    res.write('<form action="/submit" method="POST">');
    res.write("<input type='text' name='message' />");
    res.write("<input type='text' name='username' />");
    res.write('<button type="submit">Submit</button>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }

  if (url === "/submit" && method === "POST") {
    const body = [];

    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });

    return req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      console.log(parsedBody);

      const message = new URLSearchParams(parsedBody).get("message");
      console.log(`Received message: ${message}`);

      fs.writeFile("message.txt", message, "utf8", (err) => {
        if (err) {
          console.error("Error writing file:", err);
        }

        res.writeHead(302, { location: "/" });
        res.end();
      });
    });
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
}
