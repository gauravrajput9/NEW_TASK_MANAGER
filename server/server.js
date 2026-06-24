import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/mongoConnect.js";
dotenv.config();
import authRouter from "./routes/auth.routes.js";
import taskRouter from "./routes/tasks.routes.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);
app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "TaskFlow API Running",
  });
});

try {
  await connectDB();
} catch (error) {
  console.log("MongoDB Connect Error", error);
}

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server Listening On localhost:${process.env.PORT || 3000}`);
});
