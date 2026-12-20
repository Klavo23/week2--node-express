require('dotenv').config(); //load environmet variables from .env file
const express = require('express')
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Bonus:Logging middleware
app.use((req, res, next) => {  
console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
next();
})
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'front.html'));
})

//Registration route
app.post('/user', (req, res) => {
    const {name, email} = req.body || {};
    if (!name || !email) {
        return res.status(400).json({error: "name and email are required"});
    }
    res.send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
res.send(`User ${req.params.id} profile`);
});

const port = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Week 2 API live on port ${port}`);
});