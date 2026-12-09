const { AppError } = require('../../lib/error');

let ArrayTodos = [
  {
    id: 1,
    text: 'Belajar Matematika Diskrit',
    completed: false
  },
  {
    id: 2,
    text: 'Presentasi Literasi Digital pak Yusdur',
    completed: false
  },
  {
    id: 3,
    text: 'Tugas Java DDP',
    completed: false
  }
];

let nextId = 4;

function getAll() {
  if (!Array.isArray(ArrayTodos)) {
    throw new AppError(500, 'Gagal mengambil data to-do dari penyimpanan');
  }
  return ArrayTodos;
}

function getById(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    throw new AppError(400, `ID to-do "${id}" tidak valid`);
  }

  const todo = ArrayTodos.find((item) => item.id === numericId);

  if (!todo) {
    throw new AppError(404, `To-do dengan id ${id} tidak ditemukan`);
  }

  return todo;
}

function push(payload) {
  const { text, completed } = payload || {};

  if (!text || typeof text !== 'string' || text.trim() === '') {
    throw new AppError(400, 'Field "text" wajib diisi dan berupa teks');
  }

  if (completed !== undefined) {
    throw new AppError(400, 'Field "completed" tidak diperbolehkan saat membuat to-do baru');
  }

  const newTodos = {
    id: nextId++,
    text: text.trim(),
    completed: false
  };

  ArrayTodos.push(newTodos);
  return newTodos;
}

module.exports = {
  getAll,
  getById,
  push
};