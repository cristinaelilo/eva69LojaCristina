const express = require('express');
const cors = require('cors');
const controlador = require('./controllers/reservaController');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/reservas', controlador.crear);
app.get('/reservas', controlador.listar);

app.use((err, req, res, next) => {
  res.status(400).json({ error: 'JSON inválido' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});