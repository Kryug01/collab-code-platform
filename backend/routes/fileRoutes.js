const express = require("express")
const router = express.Router()

const {
  createFile,
  getProjectFiles,
  updateFile,
  deleteFile
} = require("../controllers/fileController")

router.post("/create", createFile)

router.get("/project/:projectId", getProjectFiles)

router.put("/update", updateFile)

router.delete("/delete/:fileId", deleteFile)

module.exports = router