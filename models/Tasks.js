const { v4: uuidv4 } = require('uuid');
const { format, addDays } = require('date-fns');

const now = new Date();
const fmt = date => format(date, 'yyyy-MM-dd');

const tasks = [
  {
    name: 'Налаштувати робоче середовище',
    body: 'Перевірити версію Node.js, встановити залежності та запустити локальний сервер.',
    date: fmt(now),
  },
  {
    name: 'Реалізувати GET-маршрут завдань',
    body: 'Повертати поточний список завдань у форматі JSON зі статусом 200.',
    date: fmt(addDays(now, 1)),
  },
  {
    name: 'Додати POST-запит створення',
    body: 'Приймати name, body та date з тіла запиту й додавати новий елемент у масив.',
    date: fmt(addDays(now, 2)),
  },
  {
    name: 'Зробити валідацію вхідних даних',
    body: 'Перевіряти, щоб обов’язкові поля не були порожніми перед збереженням.',
    date: fmt(addDays(now, 3)),
  },
  {
    name: 'Додати фільтрацію за датою',
    body: 'Реалізувати відбір завдань за конкретною датою або діапазоном.',
    date: fmt(addDays(now, 4)),
  },
  {
    name: 'Реалізувати оновлення завдання',
    body: 'Дозволити редагувати назву, опис або дату існуючого завдання за ідентифікатором.',
    date: fmt(addDays(now, 5)),
  },
  {
    name: 'Додати видалення завдання',
    body: 'Прибирати потрібний елемент із масиву та повертати коректний статус відповіді.',
    date: fmt(addDays(now, 6)),
  },
  {
    name: 'Налаштувати обробку помилок',
    body: 'Повертати зрозуміле повідомлення та код 404 для неіснуючих маршрутів або записів.',
    date: fmt(addDays(now, 7)),
  },
  {
    name: 'Протестувати API у клієнті',
    body: 'Перевірити всі сценарії запитів і переконатися, що відповіді відповідають очікуванням.',
    date: fmt(addDays(now, 8)),
  },
  {
    name: 'Прибрати зайві логи та підготувати реліз',
    body: 'Перевірити чистоту коду, змінні середовища та підготувати проєкт до наступного етапу.',
    date: fmt(addDays(now, 9)),
  },
];

module.exports = tasks;

class TasksDB {
  _count = 0;
  _tasks = [];
  _allTasksCount = 0;
  constructor (tasks) {
    tasks.forEach(t => this.createNewTask(t));
  }

  get totalTasks () {
    return this._allTasksCount;
  }

  getAllTasks = (page, results) => {
    return [...this._tasks].slice((page - 1) * results, page * results);
  };

  getTaskById = id => {
    return this._tasks.find(t => t.id === id) ?? null;
  };

  createNewTask = task => {
    const newTask = {
      name: 'unknown',
      body: null,
      ...task,
      date: task.date ? fmt(new Date(task.date)) : fmt(addDays(new Date(), 1)),
      id: ++this._count,
      isDone: false,
    };
    this._tasks.push(newTask);
    ++this._allTasksCount;
    return newTask;
  };

  updateTask = (id, update) => {
    const oldTask = this.deleteTask(id);
    if (!oldTask) {
      return false;
    }
    const updatedTask = { ...oldTask, ...update, id };
    this._tasks.push(updatedTask);
    return updatedTask;
  };

  deleteTask = id => {
    const tId = this._tasks.findIndex(t => t.id === id);
    return tId === -1 ? null : this._tasks.splice(tId, 1)[0];
  };
}

const TasksModel = new TasksDB(tasks);
module.exports = TasksModel;
