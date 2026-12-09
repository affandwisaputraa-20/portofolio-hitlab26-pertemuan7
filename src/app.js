const express = require('express');
const { requestLogger } = require('./middlewares/log.middlewares');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middlewares');
const todosRoute = require('./entities/Todos/todos.route');

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use('/api/todos', todosRoute);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;