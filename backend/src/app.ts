import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import sweetRoutes from "./routes/sweet.routes";



export const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/sweets", sweetRoutes);


app.get("/", (req, res) => {
  res.send("Sweet Shop API is running 🚀");
});
