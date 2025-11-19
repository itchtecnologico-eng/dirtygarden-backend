const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('DirtyGarden Backend funcionando');
});

const userRoutes = require('./routes/users');
app.use('/users', userRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Servidor corriendo en puerto ' + port));
