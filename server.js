const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); // the Middleware to parse JSON bodies (Middleware 1)


app.use(((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next(); // Passing control to the next Middleware (Middleware 2)
}));

app.use((req, res, next) => {
    console.log(`hello, i am here`);
    next();
});
app.get('/echo', (req, res) => {
    res.json({echoed: req.body }); 
});

app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  console.log(id);
res.send(id);

});

app.get('/search', (req, res) => {
  const id = req.query.id;
  console.log(id);

res.json({id: id});
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
