import { connectDB } from "./db.js";
import express from "express";

import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "./controllers/listingController.js";

const app = express();

// MIDDLEWARE

app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// ROUTES

app.get("/", (req, res) => {
  res.send("Welcome to EBD BnB");
});

app.get("/api/listings", handleGetAll);
app.get("/api/listings/:id", handleGetOne);
app.post("/api/listings", handleCreate);
app.put("/api/listings/:id", handleUpdate);
app.delete("/api/listings/:id", handleDelete);

// START APP

await connectDB();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});