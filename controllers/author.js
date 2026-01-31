const db = require('../utils/db')

// show author page with their articles
const getAuthorArticles = (req, res) => {
  const authorId = req.params.author_id

  const articlesQuery = 'SELECT * FROM article WHERE author_id = ?'
  db.query(articlesQuery, [authorId], (err, articles) => {
    if (err) throw err

    const authorQuery = 'SELECT * FROM author WHERE id = ? LIMIT 1'
    db.query(authorQuery, [authorId], (err, authorResult) => {
      if (err) throw err

      const author = authorResult[0]
      if (!author) return res.status(404).send('Author not found')

      res.render('author', {
        pageTitle: author.name,
        author: author,
        articles: articles
      })
    })
  })
}

module.exports = {
  getAuthorArticles
}
