import fs from "fs";

function deleteFile(filePath) {
  try {
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("Error deleting file:", err);
        return;
      }
      console.log(`${filePath} was deleted successfully`);
    });
  } catch (e) {
    console.log(e);
  }
}

function appendFile({msg, path}) {
  try {
    fs.appendFile(path, msg, (err) => {
    if (err) {
      console.log("error in the appendFile method", err);
    }
  });

  } catch(e) {}
}

export default {
  deleteFile,
  appendFile,
};
