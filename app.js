// app.js
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var categoriesRouter = require('./routes/categories'); // Dùng cho Roles

var app = express(); // Khởi tạo app

// View engine setup (theo lệnh generator bạn đã chạy)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Đăng ký routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/roles', categoriesRouter);

// Export app để bin/www có thể nhận diện được
module.exports = app;