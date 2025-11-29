import express from "express";
// import Database from "better-sqlite3";

// // local
// import sqlGenerator from "./utils/sqlgen.js";
// import fileUtil from "./utils/file.js";
import artistRouter from "./routers/artist.js";
import themeRouter from "./routers/themes.js";

const app = express();
app.use(express.static("_FrontendStarterFiles"));

// ROUTERS
app.use("/api/artists", artistRouter);
app.use("/api/themes", themeRouter);


// // GET ALBUMS
// app.get("/api/artists/:artistId/albums", (req, res) => {
//   try {
//     const statement = db.prepare("SELECT * FROM albums WHERE ArtistId = ?");
//     const result = statement.all(req.params.artistId);

//     if (result.length > 0) {
//       res.json(result);
//     } else {
//       fileLogger.logError("Could not find albums for this artist", "app.js:: {get albums}")
//       res.status(404).send("Could not find albums for this artist");
//     }
//   } catch (e) {
//     console.log(e);
//     res.status(500).send("Something went wrong");
//   }
// });

// // GET TRACKS
// app.get("/api/albums/:albumId/tracks", (req, res) => {
//   try {
//     const statement = db.prepare("SELECT * FROM tracks WHERE AlbumId = ?");
//     const result = statement.all(req.params.albumId);

//     if (result.length > 0) {
//       res.json(result);
//     } else {
//       res.status(404).send("Could not find tracks for this album");
//     }
//   } catch (e) {
//     console.log(e);
//     res.status(500).send("Something went wrong");
//   }
// });

// app.post(
//   "/api/albums/:albumId/albumart",
//   upload.single("albumart"),
//   (req, res) => {
//     try {
//       // GET CURRENT IMAGE AND DELETE
//       let currentImage;
//       const statement = db.prepare("SELECT * FROM albums WHERE AlbumId = ?;");
//       const result = statement.get(req.params.albumId);
//       if (result) {
//         currentImage = result.AlbumArt;
//       }

//       if(currentImage){
//         fileUtil.deleteFile(`./_FrontendStarterFiles/albumart/${currentImage}`);
//       }

//       // UPDATE WITH NEW FILE NAME
//       let name = req.file.filename;

//       if (name) {
//         // update fileName in DB
//         const body = { AlbumArt: name };
//         const { sql, values } = sqlGenerator.generateUpdateStatement(
//           "AlbumId",
//           req.params.albumId,
//           body,
//           "albums"
//         );

//         const statement = db.prepare(sql);
//         const { changes } = statement.run(values);

//         if (!changes) {
//           res.status(404).send();
//         } else {
//           res.send({
//             ...body,
//             message: "File uploaded successfully",
//           });
//         }
//       } else {
//         res.statusCode(422).send();
//       }
//     } catch (e) {
//       console.log(e);
//       res.status(500).send("Something went wrong");
//     }
//   }
// );

app.listen("3000", () => {
  console.log("Now listening on port 3000");
});
