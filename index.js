const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

require("./socket")(io);

server.listen(3000, () => {
  console.log("🔥 Scribble server running on port 3000");
});
