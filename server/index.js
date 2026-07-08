const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/boards', require('./routes/boards'));
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'UP', message: 'Server is running smoothly!' });
});

const dropLegacyUsernameIndex = async () => {
    try {
        await mongoose.connection.db.collection('users').dropIndex('username_1');
        console.log('Dropped legacy username index');
    } catch (err) {
        if (err && err.codeName !== 'IndexNotFound') {
            console.error('Could not drop legacy username index:', err);
        }
    }
};

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        await dropLegacyUsernameIndex();
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
        process.exit(1);
    }
};

connectDB();

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;