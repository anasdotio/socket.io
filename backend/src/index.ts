import "dotenv/config";
import http from "node:http";
import { Server } from "socket.io";

import { createServerApplication } from "./app/index.js";

async function main() {
  const server = http.createServer(createServerApplication());

  const port = process.env.PORT || 3000;

  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
    },
  });

  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    io.emit("message", "Welcome to the WebSocket server!");

    io.emit("welcome", {
      id: socket.id,
      message: "Welcome to the WebSocket server!",
    });

    socket.on("typing", (data) => {
      socket.broadcast.emit("typing", data);
    });

    socket.on("send-chat-message", (message) => {
      io.emit("chat-message", {
        message,
        id: socket.id,
      });
    });

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

main();
