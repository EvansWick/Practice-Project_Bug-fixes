const { ValidationError } = require('yup');
const {
  ERRORS_HANDLER_CONSTANTS: { MIDDLEWARE_FLAGS },
} = require('../constants/index');

module.exports.validationErrorHandler = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    switch (err.middlewareFlag) {
      case MIDDLEWARE_FLAGS.TASKS_BODY_VALIDATION:
        return res.status(422).send({ message: err.errors[0] });
      case MIDDLEWARE_FLAGS.TASKS_PAGINATION:
        return res.status(400).send({ message: err.errors[0] });
      default:
        next(err);
    }
  }
  next(err);
};

module.exports.errorsHandler = (err, req, res, next) => {
  if (res.headersSent) {
    // Значення для перевірки чи вже відправлено відповідь
    return;
  }

  const status = err.status || 500;
  const message = err.message || 'Server error';
  // console.log('err :>> ', err);

  res.status(status).send({message});
};
