const mongoose = require("mongoose")

const FileSchema = new mongoose.Schema({
  project_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project",
    required: true
  },

  filename: {
    type: String,
    required: true
  },

  language: {
    type: String,
    default: "javascript"
  },

  content: {
    type: String,
    default: ""
  },

  created_at: {
    type: Date,
    default: Date.now
  },

  updated_at: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("File", FileSchema)