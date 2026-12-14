// get connection to database ORM object
const Sequelize = require("sequelize");
const sequelize = new Sequelize('mysql://todo_user:password@localhost:3306/joga_sequelize');

// read models data for table representation
const models = require('../models');

// get all data from table
const getAllArtticles = (req, res) => {
  models.Article.findAll()
    .then(articles => {
      console.log(articles);
      return res.status(200).json({ articles });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
};

// show article by this slug
const getArticleBySlug = (req, res) => {
  models.Article.findOne({
    where: {
      slug: req.params.slug
    },
    include: [
      {
        model: models.Author,
      },
      {
        model: models.Tag,
        through: {
          model: models.ArticleTags
        }
      }
    ],
  })
    .then(article => {
      console.log(article);
      return res.status(200).json({ article });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
};

// export controller functions
module.exports = {
  getAllArtticles,
  getArticleBySlug
};