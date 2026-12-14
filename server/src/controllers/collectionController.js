const dbClient = require('../jsonDB');

module.exports.getCollections = (req, res, next) => {
  try {
    const collections = dbClient.client.getData('/collections');
    res.json(collections);
  } catch (error) {
    next(error);
  }
};
