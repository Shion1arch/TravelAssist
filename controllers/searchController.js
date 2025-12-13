// Backend/controllers/searchController.js
import Destination from "../models/Destination.js";

export const searchDestinations = async (req, res) => {
  try {
    const q = (req.query.q || req.query.query || "").trim();

    if (!q) {
      return res.json([]); // empty query => empty list
    }

    const regex = new RegExp(q, "i"); // case-insensitive

    const results = await Destination.find({
      $or: [
        { name: regex },
        { subtitle: regex },
        { description: regex },
        { tags: regex },
      ],
    })
      .limit(10)
      .lean();

    return res.json(results);
  } catch (err) {
    console.error("Error searching destinations:", err);
    res
      .status(500)
      .json({ error: "Server error while searching destinations" });
  }
};
