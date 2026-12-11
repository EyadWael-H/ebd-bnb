import cors from "cors";
import { connectDB } from "./db.js";
import express from "express";
import listingRoutes from "./routes/listingRoutes.js";

const app = express();

// MIDDLEWARE

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// ROUTES

app.get("/", (req, res) => {
  res.send("Welcome to EBD BnB");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/listings", listingRoutes);

// START APP

await connectDB();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});