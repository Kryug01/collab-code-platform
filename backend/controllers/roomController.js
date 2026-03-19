const Room = require("../models/Room")
const { v4: uuidv4 } = require("uuid")

exports.createRoom = async (req, res) => {
  try {

    const roomId = uuidv4()

    const room = new Room({
      roomId
    })

    await room.save()

    res.json({
      message: "Room created",
      roomId
    })

  } catch (err) {
    res.status(500).json(err)
  }
}


exports.joinRoom = async (req, res) => {
  try {

    const { roomId } = req.body

    const room = await Room.findOne({ roomId })

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      })
    }

    res.json({
      message: "Joined room",
      room
    })

  } catch (err) {
    res.status(500).json(err)
  }
}