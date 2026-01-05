
import express from 'express';
import jwt from 'jsonwebtoken';
const app = express();

app.get('/about', (req, res) => {
});


app.listen(3001, () => {
    console.log('Server is running on http://localhost:3001');
});