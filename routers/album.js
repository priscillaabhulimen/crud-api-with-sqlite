import express from "express";
import { db } from "../utils/database.js";

import fileLogger from "../utils/fileLogger.js";
import sqlGen from "../utils/sqlgen.js";
import upload  from "../utils/upload.js";

const router = express.Router();

// GET TRACKS
router.get("/:albumId/tracks", (req, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "artists",
      filterCols: ["A;bumId"],
    });
    const statement = db.prepare(sql);
    const result = statement.all(req.params.albumId);

    if (result.length > 0) {
      res.json(result);
    } else {
      res.send("Could not find tracks for this album");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/albums.js:: get album tracks");
    res.status(500).send("Something went wrong");
  }
});

// UPDATE ALBUM ART
router.post(
  "/api/albums/:albumId/albumart",
  upload.single("albumart"),
  (req, res) => {
    try {
      // GET CURRENT IMAGE AND DELETE

     _handleCurrentImage(req.params.albumId);

      // UPDATE WITH NEW FILE NAME
      let name = req.file.filename;

      if (name) {
        // update fileName in DB
        const body = { AlbumArt: name };
        const { sql, values } = sqlGen.update({
          table: "albums",
          reqBody: body,
          pkCol: "AlbumId",
        });

        const statement = db.prepare(sql);
        const { changes } = statement.run(values);

        if (!changes) {
          res.status(404).send();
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
      console.log(e);
      res.status(500).send("Something went wrong");
    }
  }
);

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

export default router;