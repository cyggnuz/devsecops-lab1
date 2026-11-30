const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_SECRET_KEY || 'NO_CONFIGURADA';

// VULNERABILIDAD 1: Secreto hardcodeado (CWE-798)
const AWS_ACCESS_KEY_ID = "AKIAQ7Z3X5V2N8K4R6TB";

app.get('/', (req, res) => {
  res.json({ status: "OK", message: "Despliegue Automatico DevSecOps v3.0 en AWS EC2" });
});

app.get('/api/status', (req, res) => {
  const isConfigured = API_KEY !== 'NO_CONFIGURADA';
  res.json({ service: "DevSecOps API", secretLoaded: isConfigured });
});

// VULNERABILIDAD 2: Code Injection / RCE con eval() sobre datos del usuario (CWE-95)
app.get('/api/debug', (req, res) => {
  const result = eval(req.query.cmd);
  res.json({ output: result });
});

app.listen(PORT, () => {
  console.log(`App corriendo en puerto ${PORT}`);
});
