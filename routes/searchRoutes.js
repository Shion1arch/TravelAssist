// Backend/routes/searchRoutes.js
import express from "express";
import { searchDestinations } from "../controllers/searchController.js";

const router = express.Router();

// GET /api/search?q=goa
router.get("/", searchDestinations);

export default router;
