import multer from "multer";
import Randomstring from "randomstring";

const storage = multer.diskStorage({
  destination: "./_FrontendStarterFiles/albumart",
  filename(req, file, callback) {
    const originalNameParts = file.originalname.split(".");
    const extension = originalNameParts[originalNameParts.length - 1];
    const filename = [Randomstring.generate(12), extension].join(".");

    callback(null, filename);
  },
});

const upload = multer({ storage: storage });

/**
 * Export of a multer middleware to handle uploads
 * @constructor
 */
export default {
    upload
}