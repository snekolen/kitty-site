const { readFile } = require("node:fs");
const path = require("node:path");
const http = require("node:http");
const port = 8080;

const express = require('express');
const app = express();
app.use(express.static('public')); // Serve files from 'public' folder
app.listen(3000);


function  readfileContent (file,res){
    readFile(file, "utf-8", (err, data) => {
        if (err) {
            console.error(`Error reading file ${file}: ${err.message}`);
            res.writeHead(500, { "Content-Type": "text/html" });
            res.end("<h1>500 - Internal Server Error</h1>");
        } else {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        }
    });
}

const server = http.createServer((req, res) => {
    file = "";
    switch (req.url) {
        case '/':
            file = path.join("./index.html");
            //res.writeHead(200, { 'Content-Type': 'image/jpg' });
            //fs.createReadStream('./images/IMG_1220.jpg').pipe(res);
            break;
        case '/about':
            file = path.join("./about.html");
            break;
        case '/contact-me':
            file = path.join("./contact-me.html");
            break;
        default:
            file =path.join("./404.html");
            break;
    }

    readfileContent(file, res);


});
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});