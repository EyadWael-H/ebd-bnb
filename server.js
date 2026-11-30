import dns from "node:dns";
import express from "express";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// DATABASE CONNECTION
async function connectDB() {
  console.log("Connecting to MongoDB...");

  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is missing from .env file");
  }

  await mongoose.connect(uri, {
    dbName: "ebd-bnb",
  });

  console.log("Connected to MongoDB");
}

// MODEL

// The shape of one listing
const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  pricePerNight: {
    type: Number,
    required: true,
  },
});

// The model
const Listing = mongoose.model("Listing", listingSchema);

// DATABASE FUNCTIONS

async function getAllListings() {
  return Listing.find();
}

async function getListingById(id) {
  if (!mongoose.isValidObjectId(id)) return null;

  return Listing.findById(id);
}

async function addListing(data) {
  return Listing.create(data);
}

async function updateListing(id, data) {
  if (!mongoose.isValidObjectId(id)) return null;

  return Listing.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  });
}

async function removeListing(id) {
  if (!mongoose.isValidObjectId(id)) return null;

  return Listing.findByIdAndDelete(id);
}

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
