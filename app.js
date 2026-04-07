require('dotenv').config()

const express = require('express')
const confessionRoutes = require('./routes/confessions')

const app = express()
app.use(express.json())
app.use('/api/v1/confessions', confessionRoutes)

const PORT = parseInt(process.env.PORT, 10) || 3000

if (require.main === module) {
  app.listen(PORT, function() {
    console.log(`running on ${PORT}`)
  })
}

module.exports = app
