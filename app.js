const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello DevSecOps 🚀');
});

// intentional vulnerability (for testing tools)
app.get('/user', (req, res) => {
    const user = req.query.name;
    res.send("Hello " + user); // XSS vulnerability
});

app.listen(3000, () => {
    console.log('App running on http://localhost:3000');
});
