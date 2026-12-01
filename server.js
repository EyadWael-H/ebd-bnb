import { connectDB } from "./db.js";
import express from "express";

import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "./models/Listing.js";


const app = express();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});


// CONTROLLERS

async function handleGetAll(req, res) {
  try {
    res.json(await getAllListings());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function handleGetOne(req, res) {
  try {
    const listing = await getListingById(req.params.id);

    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function handleCreate(req, res) {
  try {
    const { title, pricePerNight } = req.body;

    if (
      !title ||
      pricePerNight === undefined ||
      pricePerNight === null ||
      pricePerNight === ""
    ) {
      return res.status(400).json({
        error: "Title and pricePerNight are required",
      });
    }

    const listing = await addListing(req.body);

    res.status(201).json(listing);
  } catch (error) {
    if (error.name === "ValidationError" ||
        error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
  }
}

async function handleUpdate(req, res) {
  try {
    const listing = await updateListing(req.params.id, req.body);

    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
  } catch (error) {
    if (error.name === "ValidationError" ||
        error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
  }
}

async function handleDelete(req, res) {
  try {
    const listing = await removeListing(req.params.id);

    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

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
