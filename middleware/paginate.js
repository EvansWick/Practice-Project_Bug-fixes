const { paginationValidations } = require('../utils/validationSchemas');
const {
  ERRORS_HANDLER_CONSTANTS: { MIDDLEWARE_FLAGS },
} = require('../constants/index');

module.exports.paginateMiddleware = async (req, res, next) => {

  try {
    const queryParams =
      await paginationValidations.PAGINATION_QUERY_VALIDATION_SCHEMA.validate(
        req.query,
        { stripUnknown: false } // Параметр схеми для вирізання невідомих ключів
      );
    req.pagination = queryParams;
    next();
  } catch (err) {
    err.middlewareFlag = MIDDLEWARE_FLAGS.TASKS_PAGINATION;
    next(err);
  }
};
