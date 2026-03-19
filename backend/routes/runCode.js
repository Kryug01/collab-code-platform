const express = require("express")
const { exec } = require("child_process")

const router = express.Router()

router.post("/", (req, res) => {

  const { code } = req.body

  exec(`node -e "${code}"`, (error, stdout, stderr) => {

    if (error) {
      return res.json({ output: stderr })
    }

    res.json({ output: stdout })

  })

})

module.exports = router