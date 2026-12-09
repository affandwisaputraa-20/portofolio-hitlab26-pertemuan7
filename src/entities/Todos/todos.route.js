const express = require('express');
const router = express.Router();
const { getTodos, createTodo, getById } = require('./todos.controller');

router.get('/', getTodos);
router.get('/:id', getById);
router.post('/', createTodo);

module.exports = router;