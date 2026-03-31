const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve static files from root folder
app.use(express.static("."));

// WebSocket connection
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("chat message", (data) => {
    // Broadcast the message to everyone
    io.emit("chat message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});