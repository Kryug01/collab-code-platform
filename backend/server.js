const express = require("express")
const http = require("http")
const cors = require("cors")
const mongoose = require("mongoose")
const { Server } = require("socket.io")
require("dotenv").config()

// Routes
const authRoutes = require("./routes/authRoutes")
const projectRoutes = require("./routes/projectRoutes")

const fileRoutes = require("./routes/fileRoutes")

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// API Routes
app.use("/api/auth", authRoutes)
app.use("/api/projects", projectRoutes)

app.use("/api/files", fileRoutes)

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected")
})
.catch((err) => {
  console.error("MongoDB Connection Error:", err)
})

// Create HTTP Server
const server = http.createServer(app)

// Socket.IO Setup
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  socket.on("join-room", (roomId) => {
    socket.join(roomId)
    console.log(`User ${socket.id} joined room ${roomId}`)
  })

  socket.on("code-change", ({ roomId, code }) => {
    socket.to(roomId).emit("receive-code", code)
  })

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id)
  })
})

// Default Route
app.get("/", (req, res) => {
  res.send("Collaborative Code Platform Backend Running 🚀")
})

// Start Server
const PORT = process.env.PORT || 3000

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})