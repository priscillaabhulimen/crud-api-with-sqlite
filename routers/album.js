import express from "express";
import { db } from "../utils/database.js";
import { celebrate, Segments } from "celebrate";

import fileLogger from "../utils/fileLogger.js";
import fileUtil from "../utils/file.js";
import sqlGen from "../utils/sqlgen.js";
import upload from "../utils/upload.js";
import schema from "../utils/schemas/album.js";

const router = express.Router();

// GET TRACKS
router.get("/:albumId/tracks", (req, res) => {
  try {
    const albumResult = _checkAlbumId(req.params.albumId);

    if (!albumResult) {
      res.status(404).send("Could not find album");
      return;
    }

    const { sql } = sqlGen.read({
      table: "tracks",
      filterCols: ["AlbumId"],
    });
    const statement = db.prepare(sql);
    const result = statement.all(req.params.albumId);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.status(404).send("could not find tracks");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/albums.js:: get album tracks");
    res.status(500).send("Something went wrong");
  }
});

// GET ALBUM BY ID
router.get("/:albumId", (req, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "albums",
      filterCols: ["AlbumId"],
    });
    const statement = db.prepare(sql);
    const result = statement.get(req.params.albumId);

    if (result) {
      res.json(result);
    } else {
      res.status(404).send("Could not find album");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/albums.js:: get album by id");
    res.status(500).send("Something went wrong");
  }
});

// UPDATE ALBUM ART
router.post("/:albumId/albumart", upload.single("albumart"), (req, res) => {
  try {
    // GET CURRENT IMAGE AND DELETE
    _handleCurrentImage(req.params.albumId);

    const albumResult = _checkAlbumId(req.params.albumId);

    if (!albumResult) {
      res.status(404).send("Album not found");
      return;
    }

    // UPDATE WITH NEW FILE NAME
    let name = req.file.filename;

    if (name) {
      // update fileName in DB
      const body = { AlbumArt: name };
      const { sql, values } = sqlGen.update({
        table: "albums",
        reqBody: body,
        pkCol: "AlbumId",
        pkVal: req.params.albumId,
      });

      const statement = db.prepare(sql);
      const { changes } = statement.run(values);

      if (!changes) {
        res.status(400).send("Album could not be updated");
      } else {
        res.send({
          ...body,
          message: "File uploaded successfully",
        });
      }
    } else {
      res.statusCode(422).send();
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/albums.js:: add album art");
    res.status(500).send("Something went wrong");
  }
});

// ADD ALBUM
router.post(
  "/",
  celebrate({ [Segments.BODY]: schema.createAlbumFields }),
  (req, res) => {
    try {
      if (req.body.ArtistId) {
        const artistResult = _checkArtistId(req.body.ArtistId);

        if (!artistResult) {
          res.status(404).send("Artist not found");
          return;
        }
      }

      const { sql, values } = sqlGen.create({
        table: "albums",
        reqBody: req.body,
      });

      const result = db.prepare(sql).run(values);

      if (result) {
        res.status(201).json(result);
      } else {
        throw new Error("Could not perform INSERT");
      }
    } catch (e) {
      fileLogger.logError(e.message, "routers/albums.js:: create album");
      res.status(500).send("Something went wrong");
    }
  }
);

// UPDATE ALBUM
router.patch(
  "/:albumId",
  celebrate({ [Segments.BODY]: schema.updateAlbumFields }),
  (req, res) => {
    try {
      if (req.body.ArtistId) {
        const artistResult = _checkArtistId(req.body.ArtistId);

        if (!artistResult) {
          res.status(404).send("Artist not found");
          return;
        }
      }

      const albumResult = _checkAlbumId(req.params.albumId);

      if (!albumResult) {
        res.status(404).send("Album not found");
        return;
      }

      const { sql, values } = sqlGen.update({
        table: "albums",
        pkCol: "AlbumId",
        pkVal: req.params.albumId,
        reqBody: req.body,
      });

      const statement = db.prepare(sql);
      const { changes } = statement.run(values);

      if (changes) {
        res.status(204).send();
      } else {
        throw new Error("Could not perform UPDATE");
      }
    } catch (e) {
      fileLogger.logError(e, "routers/artists.js:: update album");
      res.status(500).send("Something went wrong");
    }
  }
);

// DELETE ALBUM
router.delete("/:albumId", (req, res) => {
  try {
    const albumResult = _checkAlbumId(req.params.albumId);

    if (!albumResult) {
      res.status(404).send("Album not found");
      return;
    }

    const { sql } = sqlGen.remove({
      table: "albums",
      pkCol: "AlbumId",
    });

    const statement = db.prepare(sql);
    const result = statement.run(req.params.albumId);

    if (result) {
      res.status(204).send();
    } else {
      throw new Error("Could not perform DELETE");
    }
  } catch (e) {
    fileLogger.logError(e, "routers/artists.js:: delete album");
    res.status(500).send("Something went wrong");
  }
});

// < --------------------- Private methods --------------------- >
function _handleCurrentImage(albumId) {
  const readResult = sqlGen.read({
    table: "albums",
    filterCols: ["AlbumId"],
  });

  let currentImage;
  const statement = db.prepare(readResult.sql);
  const result = statement.get(albumId);
  if (result) {
    currentImage = result.AlbumArt;
  }

  if (currentImage) {
    fileUtil.deleteFile(`./_FrontendStarterFiles/albumart/${currentImage}`);
  }
}

function _checkArtistId(artistId) {
  const { sql } = sqlGen.read({
    table: "artists",
    filterCols: ["ArtistId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(artistId);

  return result;
}

function _checkAlbumId(albumId) {
  const { sql } = sqlGen.read({
    table: "albums",
    filterCols: ["AlbumId"],
  });

  const statement = db.prepare(sql);
  const result = statement.get(albumId);

  return result;
}

export default router;
