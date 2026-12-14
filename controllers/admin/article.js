// get connection to database ORM object
const Sequelize = require("sequelize");
const sequelize = new Sequelize('mysql://todo_user:password@localhost:3306/joga_sequelize');

// read models data for table representation
const models = require('../../models');

// create new article into data table
const createArticle = (req, res) => {
  let name = req.body.name;
  let slug = req.body.slug;
  let image = req.body.image;
  let body = req.body.body;

  models.Article.create({
    name: name,
    slug: slug,
    image: image,
    body: body,
    published: new Date().toISOString().slice(0, 19).replace('T', ' ')
  })
    .then(article => {
      console.log(article);
      return res.status(200).json({ message: 'New article is added' });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
};

// update article data (GET form data / POST update)
const updateArticle = (req, res) => {
  if (req.method === 'GET') {
    Promise.all([
      models.Article.findByPk(req.params.id),
      models.Author.findAll()
    ])
      .then(([article, authors]) => {
        if (!article) {
          return res.status(404).json({ message: 'Article not found' });
        }
        return res.status(200).json({ article, authors });
      })
      .catch(error => {
        return res.status(500).send(error.message);
      });
  } else if (req.method === 'POST') {
    models.Article.update(
      {
        name: req.body.name,
        slug: req.body.slug,
        image: req.body.image,
        body: req.body.body,
        author_id: req.body.author || req.body.author_id
      },
      {
        where: { id: req.params.id }
      }
    )
      .then(() => {
        return res.status(200).json({ message: 'Article is updated' });
      })
      .catch(error => {
        return res.status(500).send(error.message);
      });
  }
};

// delete article by id
const deleteArticle = (req, res) => {
  models.Article.destroy({
    where: { id: req.params.id }
  })
    .then(() => {
      return res.status(200).json({ message: 'Article is deleted' });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
};

// export controller functions
module.exports = {
  createArticle,
  updateArticle,
  deleteArticle
};