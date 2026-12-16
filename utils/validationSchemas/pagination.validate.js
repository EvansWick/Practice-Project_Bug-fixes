const yup = require('yup');
// const {TaskModel} = require('../../models/index')

module.exports.PAGINATION_QUERY_VALIDATION_SCHEMA = yup
  .object({
    page: yup
      .number()
      .default(1)
      .typeError('page must be a number')
      .integer('not valid page number')
      .min(1),
    results: yup
      .number()
      .default(5)
      .typeError('results must be a number')
      .integer('not valid results number')
      .min(1)
      .max(100),
  })
  .noUnknown('Невідомі параметри запиту');
