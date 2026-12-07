import express, { type Application } from "express";
import morgan from "morgan";

export function createServerApplication(): Application {
  const app = express();

  app.use(morgan("dev"));
  app.use(express.json());

  return app;
}
