const express = require('express');
const cors = require('cors');                  // habilita peticiones externas
const path = require('path');

const app = express();

// ✅ Configurar motor de vistas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // carpeta de vistas

// ✅ Middlewares
app.use(cors());                                // habilita peticiones externas
app.use(express.json());                        // para JSON
app.use(express.urlencoded({ extended: true }));// para formularios

// ✅ Servir archivos estáticos (CSS, JS del cliente)
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Rutas de la API
const unidadesRoutes = require('./routes/unidades.js');
app.use('/api/unidades', unidadesRoutes);

// ✅ Ruta para renderizar la vista
app.get('/unidades', (req, res) => {
  res.render('unidades'); // busca views/unidades.ejs
});

// ✅ Iniciar servidor
const PORT = 25253;
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
