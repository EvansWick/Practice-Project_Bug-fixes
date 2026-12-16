const { tasksValidations } = require('../utils/validationSchemas');
const {ERRORS_HANDLER_CONSTANTS:{MIDDLEWARE_FLAGS}} = require('../constants/index')

module.exports.validateTaskOnCreate = async (req, res, next) => {
  const { body } = req;
  // Якщо валідація пройшла то йдемо в контроллер
  try {
    const validatedTask =
      await tasksValidations.CREATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validatedTask;
    next();
  } catch (err) {
    // Якщо валідація не пройшла - то йдемо в загальний обробник помилок (errorHandler.js)
    err.middlewareFlag = MIDDLEWARE_FLAGS.TASKS_BODY_VALIDATION;

    next(err);
  }
};

module.exports.validateTaskOnUpdate = async (req, res, next) => {
  const { body } = req;
  try {
    const validatedTask =
      await tasksValidations.UPDATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validatedTask;
    next();
  } catch (err) {
    next(err);
  }
};
