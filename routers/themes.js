import express from "express";
import { db } from "../utils/database.js";

import fileLogger from "../utils/fileLogger.js";
import sqlGen from "../utils/sqlgen.js";

const router = express.Router();

// GET THEMES
router.get("/", (_, res) => {
  try {
    const { sql } = sqlGen.read({
      table: "themes",
    });
    const statement = db.prepare(sql);
    const result = statement.all();

    
    res.json(result || []);
    
  } catch (e) {
    fileLogger.logError(e.message, "routers/themes.js:: get themes");
    res.status(500).send("Something went wrong");
  }
});

export default router;
