import express from "express";
import { db } from "../utils/database.js";

const router = express.Router();

// GET ARTISTS
router.get("/", (_, res) => {
  try {
    const statement = db.prepare("SELECT * FROM artists");
    const result = statement.all();

    if (result.length > 0) {
      res.json(result);
    } else {
      res.status(404).send("Could not find artists");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: get artists");
    res.status(500).send("Something went wrong");
  }
});

// SEARCH ARTISTS
router.get("/search/:searchQuery", (req, res) => {
  try {
    const statement = db.prepare(`SELECT * FROM artists WHERE Name LIKE '%${req.params.searchQuery}%'`);
    const result = statement.all();

    if (result.length > 0) {
      res.json(result);
    } else {
      res.status(404).send("Could not find artists");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: search artists");
    res.status(500).send("Something went wrong");
  }
});

export default router;
