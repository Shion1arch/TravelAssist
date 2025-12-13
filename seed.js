// Backend/seed.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Destination from "./models/Destination.js";

dotenv.config();

const destinations = [
  {
    name: "Shillong, Meghalaya",
    subtitle: "Hills · Cafés · Waterfalls",
    description:
      "Misty hills, cozy cafés and scenic road trips with local guides who know every corner.",
    image: "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg",
    duration: "3–4 days",
    rating: 4.8,
    tags: ["shillong", "meghalaya", "hills", "northeast"],
  },
  {
    name: "Goa, India",
    subtitle: "Beaches · Nightlife",
    description:
      "Sunset beaches, vibrant nightlife and handpicked stays away from the usual crowd.",
    image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg",
    duration: "4–5 days",
    rating: 4.7,
    tags: ["goa", "beach", "nightlife"],
  },
  {
    name: "Darjeeling, West Bengal",
    subtitle: "Tea · Toy Train",
    description:
      "Tea gardens, toy train rides and calm mountain mornings curated by locals.",
    image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
    duration: "3 days",
    rating: 4.6,
    tags: ["darjeeling", "tea", "hills", "west bengal"],
  },
];

const seedDestinations = async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected for seeding");

    await Destination.deleteMany({});
    console.log("🧼 Cleared Destination collection");

    await Destination.insertMany(destinations);
    console.log("🌱 Seeded Destination collection");

    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seedDestinations();
