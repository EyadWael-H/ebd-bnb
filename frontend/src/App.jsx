import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import AddListingPage from "./pages/AddListingPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { getListings, createListing, removeListing } from "./api/listings.js";

function App() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getListings()
      .then((data) => setListings(data))
      .catch(() => setError("Can't reach the API."))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.title = `ebd bn'b (${listings.length} listings)`;
  }, [listings]);

  async function addListing(listing) {
  const saved = await createListing(listing);
  setListings([...listings, saved]);
}

  async function deleteListing(id) {
  await removeListing(id);
  setListings(listings.filter((l) => l._id !== id));
}

  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error">{error}</p>;

  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage listings={listings} onDelete={deleteListing} />} />
        <Route path="/listings/:id" element={<ListingPage listings={listings} />} />
        <Route path="/add" element={<AddListingPage onAdd={addListing} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default App;