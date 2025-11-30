import express from "express";
// import Database from "better-sqlite3";

// // local
// import sqlGenerator from "./utils/sqlgen.js";
// import fileUtil from "./utils/file.js";
import artistRouter from "./routers/artist.js";
import albumRouter from "./routers/album.js";
import themeRouter from "./routers/themes.js";

const app = express();
app.use(express.static("_FrontendStarterFiles"));

// ROUTERS
app.use("/api/artists", artistRouter);
app.use("/api/themes", themeRouter);
app.use("/api/albums", albumRouter);

app.listen("3000", () => {
  console.log("Now listening on port 3000");
});
