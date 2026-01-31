const mysql = require('mysql2')

// setup database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'qwerty',
  database: 'joga_mysql'
})

// connect to database
db.connect((err) => {
  if (err) {
    console.error('DB connection error:', err)
    return
  }
  console.log('Connected to joga_mysql db')
})

module.exports = db
