const Project = require("../models/Project")

exports.createProject = async (req, res) => {
  try {

    const { name, ownerId } = req.body

    const project = new Project({
      name,
      owner: ownerId,
      members: [ownerId]
    })

    await project.save()

    res.status(201).json(project)

  } catch (err) {
    res.status(500).json(err)
  }
}

exports.getProjects = async (req, res) => {
  try {

    const { userId } = req.params

    const projects = await Project.find({
      members: userId
    })

    res.json(projects)

  } catch (err) {
    res.status(500).json(err)
  }
}