const File = require("../models/File")

// Create file
exports.createFile = async (req, res) => {
  try {

    const { project_id, filename, language } = req.body

    const file = new File({
      project_id,
      filename,
      language
    })

    await file.save()

    res.status(201).json(file)

  } catch (err) {
    res.status(500).json(err)
  }
}


// Get files of project
exports.getProjectFiles = async (req, res) => {
  try {

    const { projectId } = req.params

    const files = await File.find({
      project_id: projectId
    })

    res.json(files)

  } catch (err) {
    res.status(500).json(err)
  }
}


// Update file content
exports.updateFile = async (req, res) => {
  try {

    const { fileId, content } = req.body

    const file = await File.findByIdAndUpdate(
      fileId,
      {
        content,
        updated_at: Date.now()
      },
      { new: true }
    )

    res.json(file)

  } catch (err) {
    res.status(500).json(err)
  }
}


// Delete file
exports.deleteFile = async (req, res) => {
  try {

    const { fileId } = req.params

    await File.findByIdAndDelete(fileId)

    res.json({ message: "File deleted" })

  } catch (err) {
    res.status(500).json(err)
  }
}