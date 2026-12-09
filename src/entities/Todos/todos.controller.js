const todoModel = require('./todos.model');
const { AppError } = require('../../lib/error');

function getTodos(req, res, next) {
  try {
    const data = todoModel.getAll();

    if (!Array.isArray(data)) {
      throw new AppError(500, 'Gagal mengambil data to-do');
    }

    if (data.length === 0) {
      throw new AppError(404, 'Data to-do tidak ditemukan');
    }

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil data to-do',
      data
    });
  } catch (err) {
    next(err);
  }
}

function getById(req, res, next) {
  try {
    const data = todoModel.getById(req.params.id);

    if (!data || typeof data !== 'object') {
      throw new AppError(500, 'Gagal mengambil detail to-do');
    }

    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil detail to-do',
      data
    });
  } catch (err) {
    next(err);
  }
}

function createTodo(req, res, next) {
  try {
    if (!req.body || typeof req.body !== 'object') {
      throw new AppError(400, 'Body request harus berupa objek JSON');
    }

    const { text, completed } = req.body;

    if (typeof text !== 'string') {
      throw new AppError(400, 'Field "text" wajib bertipe teks (string)');
    }

    if (text.trim() === '') {
      throw new AppError(400, 'Field "text" tidak boleh kosong');
    }

    if (completed !== undefined) {
      throw new AppError(400, 'Field "completed" tidak diperbolehkan saat membuat to-do baru');
    }

    const created = todoModel.push({
      text: text.trim()
    });

    return res.status(201).json({
      success: true,
      message: 'To-do berhasil ditambahkan',
      data: created
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getTodos,
  getById,
  createTodo
};