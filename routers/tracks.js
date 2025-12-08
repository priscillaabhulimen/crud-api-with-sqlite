import express from "express";
import { db } from "../utils/database.js";
import { celebrate, Segments } from "celebrate";

import fileLogger from "../utils/fileLogger.js";
import sqlGen from "../utils/sqlgen.js";
import schema from "../utils/schemas/track.js";

const router = express.Router();

// CREATE TRACK
router.post(
  "/",
  celebrate({ [Segments.BODY]: schema.createTrackFields }),
  (req, res) => {
    try {
      if(req.body.AlbumId){
        const albumResult = _checkAlbumId(req.body.AlbumId);
        
        if (!albumResult) {
          res.status(404).send("Album not found");
          return;
        }
      }

      if(req.body.GenreId){
        const genreResult = _checkGenreId(req.body.GenreId);
        
        if (!genreResult) {
          res.status(404).send("Genre not found");
          return;
        }
      }

      if(req.body.MediaTypeId){
        const mediaTypeResult = _checkMediaTypeId(req.body.MediaTypeId);
        
        if (!mediaTypeResult) {
          res.status(404).send("Media Type not found");
          return;
        }
      }

      const { sql, values } = sqlGen.create({
        table: "tracks",
        reqBody: req.body,
      });
      const statement = db.prepare(sql);
      const result = statement.run(values);

      if (result) {
        res.status(201).json(result);
      } else {
        throw new Error("Could not perform INSERT");
      }
    } catch (e) {
      fileLogger.logError(e.message, "routers/tracks.js:: get track by id");
      res.status(500).send("Something went wrong");
    }
  }
);

// GET TRACK BY ID
router.get("/:trackId", (req, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "tracks",
      filterCols: ["TrackId"],
    });
    const statement = db.prepare(sql);
    const result = statement.get(req.params.trackId);

    if (result) {
      res.json(result);
    } else {
      res.status(404).send();
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/tracks.js:: get track by id");
    res.status(500).send("Something went wrong");
  }
});

// UPDATE TRACK
router.patch(
  "/:trackId",
  celebrate({ [Segments.BODY]: schema.updateTrackFields }),
  (req, res) => {
    try {
      if(req.body.AlbumId){
        const albumResult = _checkAlbumId(req.body.AlbumId);
        
        if (!albumResult) {
          res.status(404).send("Album not found");
          return;
        }
      }

      if(req.body.GenreId){
        const genreResult = _checkGenreId(req.body.GenreId);
        
        if (!genreResult) {
          res.status(404).send("Genre not found");
          return;
        }
      }

      if(req.body.MediaTypeId){
        const mediaTypeResult = _checkMediaTypeId(req.body.MediaTypeId);
        
        if (!mediaTypeResult) {
          res.status(404).send("Media Type not found");
          return;
        }
      }

      const trackResult = _checkTrackId(req.params.trackId);

      if (!trackResult) {
        res.status(404).send("Track not found");
        return;
      }

      const { sql, values } = sqlGen.update({
        table: "tracks",
        pkCol: "TrackId",
        pkVal: req.params.trackId,
        reqBody: req.body,
      });
      const { changes } = db.prepare(sql).run(values);

      if (changes) {
        res.status(204).send();
      } else {
        throw new Error("Could not perform UPDATE");
      }
    } catch (e) {
      fileLogger.logError(e.message, "routers/tracks.js:: get track by id");
      res.status(500).send("Something went wrong");
    }
  }
);

// DELETE TRACK
router.delete("/:trackId", (req, res) => {
  try {
    const trackResult = _checkTrackId(req.params.trackId);

    if (!trackResult) {
      res.status(404).send("Track not found");
      return;
    }

    const { sql } = sqlGen.remove({
      table: "tracks",
      pkCol: "TrackId",
    });
    const result = db.prepare(sql).run(req.params.trackId);

    if (result) {
      res.status(204).send();
    } else {
      throw new Error("Could not perform DELETE");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/tracks.js:: get track by id");
    res.status(500).send("Something went wrong");
  }
});

// < --------------------- Private methods --------------------- >
function _checkAlbumId(albumId) {
  const { sql } = sqlGen.read({
    table: "albums",
    filterCols: ["AlbumId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(albumId);

  return result;
}

function _checkTrackId(trackId) {
  const { sql } = sqlGen.read({
    table: "tracks",
    filterCols: ["TrackId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(trackId);

  return result;
}

function _checkMediaTypeId(mediaTypeId) {
  const { sql } = sqlGen.read({
    table: "media_types",
    filterCols: ["MediaTypeId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(mediaTypeId);

  return result;
}

function _checkGenreId(genreId) {
  const { sql } = sqlGen.read({
    table: "genres",
    filterCols: ["GenreId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(genreId);

  return result;
}

export default router;
