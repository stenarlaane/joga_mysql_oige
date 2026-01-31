const db = require('../utils/db')

// show all articles (homepage)
const getAllArticles = (req, res) => {
  const query = 'SELECT * FROM article'
  db.query(query, (err, result) => {
    if (err) throw err

    res.render('index', {
      pageTitle: 'Yoga Blog',
      articles: result
    })
  })
}

// show article by slug (single article page)
const getArticleBySlug = (req, res) => {
  const slug = req.params.slug

  const query = `
    SELECT
      article.id,
      article.name,
      article.slug,
      article.image,
      article.body,
      article.published,
      article.author_id,
      author.name AS author_name
    FROM article
    INNER JOIN author ON article.author_id = author.id
    WHERE article.slug = ?
    LIMIT 1
  `

  db.query(query, [slug], (err, result) => {
    if (err) throw err

    const article = result[0]
    if (!article) return res.status(404).send('Article not found')

    res.render('article', {
      pageTitle: article.name,
      article: article
    })
  })
}

module.exports = {
  getAllArticles,
  getArticleBySlug
}
