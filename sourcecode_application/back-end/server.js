const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

global.Vocab = require('./api/models/helpdeskModel');
const routes = require('./api/routes/helpdeskRoutes');

// MongoDB connection
mongoose.set('strictQuery', true);

mongoose.connect('mongodb://127.0.0.1:27017/coursework')
.then(() => {
    console.log('MongoDB connected successfully');
})
.catch((err) => {
    console.error('MongoDB connection error:', err);
});

const port = process.env.PORT || 3000;
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
routes(app);

// 404 handler (để cuối cùng)
app.use((req, res) => {
    res.status(404).send({
    url: `${req.originalUrl} not found`
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});