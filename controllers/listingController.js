import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "../models/Listing.js";

// GET ALL LISTINGS
export async function handleGetAll(req, res) {
  try {
    res.json(await getAllListings());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// GET ONE LISTING
export async function handleGetOne(req, res) {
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

// CREATE LISTING
export async function handleCreate(req, res) {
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
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
  }
}

// UPDATE LISTING
export async function handleUpdate(req, res) {
  try {
    const listing = await updateListing(req.params.id, req.body);

    if (!listing) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
  } catch (error) {
    if (
      error.name === "ValidationError" ||
      error.name === "CastError"
    ) {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
  }
}

// DELETE LISTING
export async function handleDelete(req, res) {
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