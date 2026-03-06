const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Reglas de bloqueo dinámicas
const dynamicRules = [
  {
    id: 1001,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '||newadserver.com',
      resourceTypes: ['image', 'script', 'xmlhttprequest']
    }
  },
  // Agregar más reglas aquí
];

// Endpoint para obtener reglas
app.get('/rules', (req, res) => {
  res.json(dynamicRules);
});

// Endpoint para actualizar reglas (para admin)
app.post('/rules', (req, res) => {
  // Lógica para actualizar reglas
  res.json({ success: true });
});

// Servir archivos estáticos de la extensión
app.use(express.static('.'));

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor Anexus corriendo en puerto ${port}`);
});