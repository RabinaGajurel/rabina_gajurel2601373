import express from "express";
import cors from "cors";
import "./models/index.js";
import { loggers } from "./middlewares/loggers.js";
import studentRoutes from "./routes/studentRoutes.js";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();


const API_BASE_URL = import.meta.env.DEV
  ? import.meta.env.VITE_API_BASE_DEV
  : import.meta.env.VITE_API_BASE_PROD;

export default API_BASE_URL;
app.use(loggers);
app.use(express.json());
app.get("/", (req, res) => {
  res.send("api running");
});

app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);
// app.listen(PORT,()=>{
//     console.log(`server running on ${PORT}`);
// })

app.use(notFoundHandler);   // must come after all real routes
app.use(errorHandler);
export default app;