const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()
const router = express.Router()


router.get('/login', (req, res) => res.render('login'))
router.get('/register', (req, res) => res.render('register'))


router.post('/register', async (req, res) => {
const { name, email, password } = req.body
const hash = await bcrypt.hash(password, 10)
await prisma.user.create({ data: { name, email, password: hash } })
res.redirect('/login')
})


router.post('/login', async (req, res) => {
const { email, password } = req.body
const user = await prisma.user.findUnique({ where: { email } })
if (!user) return res.redirect('/login')


const valid = await bcrypt.compare(password, user.password)
if (!valid) return res.redirect('/login')


const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET)
res.cookie('token', token)
res.redirect('/residence')
})


module.exports = router