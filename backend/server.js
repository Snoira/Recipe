import Express from 'express';
const app = Express()

app.get('/', (req, res) => {
    res.send('Hello World')
})

const port = process.env.PORT || 3000

app.listen(port, () => {
    console.log("Server is running");
})