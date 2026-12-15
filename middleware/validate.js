const yup = require('yup');

const CREATE_CONRACT_VALIDATION_SCHEMA = yup.object({
  name: yup.string().trim().min(2).max(20).required(),
  body: yup
    .string()
    .trim()
    .min(2)
    .max(60, 'Максимум 60 символи для опису')
    .matches(
      /^(?![\s\S]*[[\]{}$~^<>`\\|])[\s\S]+$/,
      'Опис містить заборонені спеціальні символи'
    ),
    date: yup.date().max(new Date())
});

module.exports.validateTaskOnCreate = async (req, res, next) => {
  const {body} = req;
    try {
    const validatedTask = await CREATE_CONRACT_VALIDATION_SCHEMA.validate(body)
    req.body = validatedTask;
    next();

  } catch(err) {
    res.status(422).send('Validation error')
  }
};

module.exports.validateTaskOnUpdate = (req, res, next) => {
  next();
};
