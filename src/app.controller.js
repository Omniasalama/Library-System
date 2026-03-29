/** @format */

import express from "express";
import { databaseConnection } from "./database/connection.js";
import userRouter from "./modules/user/user.controller.js";
import bookRouter from "./modules/book/book.controller.js";
import transactionsRouter from "./modules/transactions/transactions.controller.js";
export const bootstrap = () => {
  const app = express();

  app.use(express.json());
  app.use("/api/users", userRouter);
  app.use("/api/books", bookRouter);
  app.use("/api/transactions",transactionsRouter);
  databaseConnection();
  app.listen(3000, () => {
    console.log("running on 3000");
  });
};
