import express from "express";
import { db } from "../utils/database.js";

import fileLogger from "../utils/fileLogger.js";
import sqlGen from "../utils/sqlgen.js";

const router = express.Router();

// GET ARTISTS
router.get("/", (_, res) => {
  try {
    const { sql } = sqlGen.read({table: "artists"});
    const statement = db.prepare(sql);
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
    const searchQuery = `%${req.params.searchQuery}%`;
    const {sql}= sqlGen.read({
      table: "artists",
      filterCols: ["Name"],
      searchableCols: ["Name"],
    });

    const statement = db.prepare(sql);
    const result = statement.all(searchQuery);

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

// GET ARTIST ALBUMS
router.get("/:artistId/albums", (req, res) => {
  try {
    const {sql}= sqlGen.read({
      table: "albums",
      filterCols: ["ArtistId"],
    });
    const statement = db.prepare(sql);
    const result = statement.all(req.params.artistId);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.status(404).send("Could not find albums");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: get artist albums");
    res.status(500).send("Something went wrong");
  }
});

export default router;
