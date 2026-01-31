const express = require('express')
const path = require('path')
const hbs = require('express-handlebars')

// importing routes
const articleRoutes = require('./routes/article')
const authorRoutes = require('./routes/author')

const app = express()

// add template engine extensions and files extensions
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'hbs')
app.engine('hbs', hbs.engine({
  extname: 'hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views', 'layouts')
}))

// setup static public directory
app.use(express.static(path.join(__dirname, 'public')))

// forms support
app.use(express.urlencoded({ extended: true }))

// use routes
app.use('/', articleRoutes)
app.use('/article', articleRoutes)
app.use('/author', authorRoutes)

// app start point
app.listen(3000, () => {
  console.log('App is started at http://localhost:3000')
})
