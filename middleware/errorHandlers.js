const { ValidationError } = require("yup");

module.exports.validationErrorHandler = (err, req, res, next) => {
  if (err instanceof ValidationError) {
    return res.status(422).send({ message: err.errors[0] });
  }
  console.log('err :>> ', err);
  next(err);
};

module.exports.errorsHandler = (err, req, res, next) => {
  if (res.headersSent) {
    // Значення для перевірки чи вже відправлено відповідь
    return;
  }
  console.log('err :>> ', err);

  res.status(500).send('Server error');
};
