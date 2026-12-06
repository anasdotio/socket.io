import express, { type Application } from "express";
import morgan from "morgan";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function createServerApplication(): Application {
  const app = express();

  app.use(morgan("dev"));
  app.use(express.json());

  const publicDir = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../../public",
  );

  app.use(express.static(publicDir));

  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
  });

  return app;
}
