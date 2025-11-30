import express from "express";
import { db } from "../utils/database.js";
import fileLogger from "../utils/fileLogger.js"

const router = express.Router();

// GET TRACKS
router.get("/:albumId/tracks", (req, res) => {
  try {
    const statement = db.prepare("SELECT * FROM tracks WHERE AlbumId=?;");
    const result = statement.all(req.params.albumId);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.json([]);
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/albums.js:: get album tracks");
    res.status(500).send("Something went wrong");
  }
});

export default router;