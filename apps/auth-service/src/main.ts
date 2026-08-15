import express, { Express } from "express";
import cors from "cors";
import { errorMiddleware } from "../../../packages/error-handler/error-middleware";
import cookieParser from "cookie-parser";

const port = process.env.PORT ? Number(process.env.PORT) : 5001;

const app: Express = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true,
  }),
);

app.get("/", (req, res) => {
  res.send({ message: "Hello API" });
});

app.use(errorMiddleware);

const server = app.listen(port, () => {
  console.log(`Auth service is running at http://localhost:${port}`);
});

server.on("error", (err) => {
  console.log("Server Error", err);
});
