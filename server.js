const express = require("express");
const app = express();
app.use(express.static("public"));
app.get("/", (req, res) => {
  res.send(
    "<h1>Excelente lo logramos</h1><p><u>Node.js</u> está funcionando en Docker.</p>",
  );
});

// Usamos 0.0.0.0 para que Docker "escuche" a tu Windows
app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor activo en puerto 3000");
});
