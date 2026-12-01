// get connection to database ORM object
const Sequelize = require("sequelize");
const sequelize = new Sequelize('mysql://todo_user:password@localhost:3306/joga_sequelize');

// read model data for table representation
const Article = require('../models/article')(sequelize, Sequelize.DataTypes);

// get all data from table
const getAllArtticles = (req, res) => {
  Article.findAll()
    .then(articles => {
      console.log(articles)
      return res.status(200).json({ articles });
    })
    .catch(error => {
      return res.status(500).send(error.message);
    })
}

// export controller functions
module.exports = {
  getAllArtticles
};