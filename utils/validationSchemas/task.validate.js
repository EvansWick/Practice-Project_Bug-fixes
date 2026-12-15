const yup = require('yup');

const NAME_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .min(2, "Ім'я має містити хоча б 2 символи")
  .max(20);
const BODY_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .min(2)
  .max(60, 'Максимум 60 символи для опису')
  .matches(
    /^(?![\s\S]*[[\]{}$~^<>`\\|])[\s\S]+$/,
    'Опис містить заборонені спеціальні символи'
  );

const DATE_VALIDATION_SCHEMA = yup.date().max(new Date());

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  name: NAME_VALIDATION_SCHEMA.required(),
  body: BODY_VALIDATION_SCHEMA.required(),
  date: DATE_VALIDATION_SCHEMA.required(),
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup.object({
  name: NAME_VALIDATION_SCHEMA,
  body: BODY_VALIDATION_SCHEMA,
  date: DATE_VALIDATION_SCHEMA,
  isDone: yup.boolean(),
});
