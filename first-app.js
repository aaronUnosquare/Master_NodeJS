import fs from "fs";

fs.writeFileSync("hello.txt", "Hello, World!", "utf8");
console.log("File created successfully!");
