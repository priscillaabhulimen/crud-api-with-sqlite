import express from "express";
import { db } from "../utils/database.js";

import fileLogger from "../utils/fileLogger.js"

const router = express.Router();

// GET THEMES
router.get("/", (_, res) => {
  try {
    const statement = db.prepare("SELECT * FROM themes");
    const result = statement.all();

    if (result.length > 0) {
      res.json(result);
    } else {
      res.status(404).send("Could not find themes");
    }
  } catch (e) {
    fileLogger.logError(e.message, "routers/themes.js:: get themes");
    res.status(500).send("Something went wrong");
  }
});

export default router;