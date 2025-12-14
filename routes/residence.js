const express = require('express')
const router = express.Router()

// middleware
const auth = require('../middleware/auth')

// POST /residence
router.post('/', auth, async (req, res, next) => {
  try {
    const { name, nim, major } = req.body

    if (!name || !nim || !major) {
      return res.status(400).send('All fields are required')
    }

    // sementara: belum ke database
    console.log({
      name,
      nim,
      major,
      user: req.user
    })

    res.send('Data residence berhasil dikirim')
  } catch (err) {
    next(err)
  }
})

module.exports = router
