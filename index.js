const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

const usuarios = [
  { id: 1, nombre: "Brandon" },
  { id: 2, nombre: "Ana" }
];

app.get('/', (req, res) => {
  res.send('Servicio usuarios funcionando');
});

app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});