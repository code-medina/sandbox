import express, { type NextFunction, type Response, type Request } from "express";
import productsRouter from "./modules/products.routes.js";
import { errorHandler } from "./shared/middleware/error.handler.js";
const app: express.Application = express();

app.use(express.json());

app.use("/api",productsRouter);
app.use(errorHandler);


export default app;