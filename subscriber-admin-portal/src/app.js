const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const subscriberRoutes = require('./routes/subscribers');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/subscribers', subscriberRoutes);

// Home route
app.get('/', (req, res) => {
    res.redirect('/subscribers');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});