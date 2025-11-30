import express from "express";
import { db } from "../utils/database.js";
import { celebrate, Segments } from "celebrate";

import fileLogger from "../utils/fileLogger.js";
import sqlGen from "../utils/sqlgen.js";
import schema from "../utils/schemas/artist.js";

const router = express.Router();

// GET ARTISTS
router.get("/", (_, res) => {
  try {
    const { sql } = sqlGen.read({ table: "artists" });
    const statement = db.prepare(sql);
    const result = statement.all();

    if (result.length > 0) {
      res.json(result);
    } else {
      res.json([]);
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
    const { sql } = sqlGen.read({
      table: "artists",
      filterCols: ["Name"],
      searchableCols: ["Name"],
    });

    const statement = db.prepare(sql);
    const result = statement.all(searchQuery);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.json([]);
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: search artists");
    res.status(500).send("Something went wrong");
  }
});

// GET ARTIST BY ID
router.get("/:artistId", (req, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "artists",
      filterCols: ["ArtistId"],
    });
    const statement = db.prepare(sql);
    const result = statement.get(req.params.artistId);

    if (result) {
      res.json(result);
    } else {
      res.status(404).json();
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: get artist albums");
    res.status(500).send("Something went wrong");
  }
});

// GET ARTIST ALBUMS
router.get("/:artistId/albums", (req, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "albums",
      filterCols: ["ArtistId"],
    });
    const statement = db.prepare(sql);
    const result = statement.all(req.params.artistId);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.json([]);
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/artists.js:: get artist albums");
    res.status(500).send("Something went wrong");
  }
});

// ADD ARTIST
router.post(
  "/",
  celebrate({ [Segments.BODY]: schema.createArtistFields }),
  (req, res) => {
    try {
      const { sql, values } = sqlGen.create({
        table: "artists",
        reqBody: req.body
      });

      const statement = db.prepare(sql);
      const result = statement.run(values);

      if (result) {
        res.status(201).json(result);
      } else {
        throw new Error("Could not perform INSERT");
      }
    } catch (e) {
      fileLogger.logError(e.message, "routers/artists.js:: get artist albums");
      res.status(500).send("Something went wrong");
    }
  }
);

// UPDATE ARTIST
router.patch(
  "/:artistId",
  celebrate({ [Segments.BODY]: schema.updateArtistFields }),
  (req, res) => {
    try {
      const { sql, values } = sqlGen.update({
        table: "artists",
        pkCol: "ArtistId",
        pkVal: req.params.artistId,
        reqBody: req.body
      });

      const statement = db.prepare(sql);
      const { changes } = statement.run(values);

      if (changes) {
        res.json(changes);
      } else {
        throw new Error("Could not perform UPDATE");
      }
    } catch (e) {
      fileLogger.logError(e, "routers/artists.js:: update artist");
      res.status(500).send("Something went wrong");
    }
  }
);

// DELETE ARTIST
router.delete(
  "/:artistId",
  (req, res) => {
    try {
      const { sql } = sqlGen.remove({
        table: "artists",
        pkCol: "ArtistId"
      });

      const statement = db.prepare(sql);
      const result = statement.run(req.params.artistId);

      if (result) {
        res.status(201).json(result);
      } else {
        res.status(404).send("Could not delete artist");
      }
    } catch (e) {
      fileLogger.logError(e.message, "routers/artists.js:: delete artist");
      res.status(500).send("Something went wrong");
    }
  }
);

export default router;
