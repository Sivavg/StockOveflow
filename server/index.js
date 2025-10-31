import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/users.js';
import questionRoutes from './routes/Questions.js';
import answerRoutes from './routes/Answers.js';
import commentRoutes from './routes/Comments.js';

// Initialize the Express app
const app = express();
dotenv.config();

// Middleware setup
app.use(express.json({ limit: "30mb", extended: true }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));
app.use(cors());

// Basic route to test the server
app.get('/', (req, res) => {
    res.send("This is a StackOverflow Clone API");
});

// Use routes
app.use('/user', userRoutes);
app.use('/questions', questionRoutes);
app.use('/answer', answerRoutes);
app.use('/comment', commentRoutes);

// Port configuration
const PORT = process.env.PORT || 5001;

// Database connection
const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://localhost:27017/stackOverflow';

// Set strictQuery option to suppress the warning
mongoose.set('strictQuery', false);

mongoose.connect(DATABASE_URL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Database connection error:', err.message);
    });

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});
