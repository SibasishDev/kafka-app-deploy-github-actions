import expreess from 'express';

const app = expreess();

const PORT = process.env.PORT ?? 8080;

app.get('/', (req, res) => {

    return res.send({message: 'Hello from the Server'});

});

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});