const express = require('express')
const router = express.Router()

const db = require('../db')

router.get('/', async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT u.name FROM users as u'
    )

    res.json(users)

  } catch (error) {
    console.error(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
})

module.exports = router