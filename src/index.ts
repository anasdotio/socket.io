import "dotenv/config";
import http from "node:http";
import { Server } from "socket.io";

import { createServerApplication } from "./app/index.js";

async function main() {
  const server = http.createServer(createServerApplication());

  const port = process.env.PORT || 3000;

  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

main();
