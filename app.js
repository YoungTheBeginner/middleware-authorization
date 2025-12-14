const express = require('express')
const path = require('path')
const cookieParser = require('cookie-parser')

const logger = require('./middleware/logger')
const errorHandler = require('./middleware/errorHandler')

const indexRouter = require('./routes/index')
const authRouter = require('./routes/auth')
const residenceRouter = require('./routes/residence')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, 'public')))

// 🔴 PASTIKAN INI FUNCTION
app.use(logger)

// 🔴 ROUTES
app.use('/', indexRouter)
app.use('/', authRouter)
app.use('/residence', residenceRouter)

// 🔴 ERROR HANDLER (PALING AKHIR)
app.use(errorHandler)

module.exports = app

