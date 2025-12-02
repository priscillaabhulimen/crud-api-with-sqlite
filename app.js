import express from "express";
export { errors } from "celebrate";

import artistRouter from "./routers/artist.js";
import albumRouter from "./routers/album.js";
import themeRouter from "./routers/themes.js";
import tracksRouter from "./routers/tracks.js";
import mediaTypeRouter from "./routers/mediaTypes.js";
import { errors } from "celebrate";

const app = express();
app.use(express.static("_FrontendStarterFiles"));
app.use(express.json());

// ROUTERS
app.use("/api/artists", artistRouter);
app.use("/api/themes", themeRouter);
app.use("/api/albums", albumRouter);
app.use("/api/tracks", tracksRouter);
app.use("/api/mediatypes", mediaTypeRouter);

app.use(errors({ statusCode: 422 }));

app.listen("3000", () => {
  console.log("Now listening on port 3000");
});
