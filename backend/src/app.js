import express from "express";
import dotenv from "dotenv";
import productRouter from "./routers/productsRouter.js";
import userRouter from "./routers/userRouter.js";
import cors from "cors";

dotenv.config();

const app = express();


app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());
app.use("/api/products", productRouter);
app.use("/api/user",userRouter)
export default app;