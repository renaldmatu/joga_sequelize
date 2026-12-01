// get connection to database ORM object
const Sequelize = require("sequelize");
const sequelize = new Sequelize('mysql://todo_user:password@localhost:3306/joga_sequelize');

// read models data for table representation
const models = require('../models');

// show author articles by author id
const getAuthorArticles = (req, res) => {
  models.Author.findByPk(req.params.id, {
    include: [{
      model: models.Article
    }]
  })
    .then(author => {
      console.log(author);
      return res.status(200).json({ author });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    });
};

// export controller functions
module.exports = {
  getAuthorArticles
};