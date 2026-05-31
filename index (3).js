require("dotenv").config();
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Tienda de Videojuegos</title>
        </head>
        <body>
            <h1>Tienda de Videojuegos</h1>
            <h2>Seguridad de los códigos de acceso</h2>
            <p>
                Los códigos de acceso de una tienda de videojuegos deben
                mantenerse confidenciales para evitar accesos no autorizados.
            </p>
            <button onclick="mostrarInformacion()">
                Mostrar información
            </button>
            <div id="resultado"></div>
            <script>
                async function mostrarInformacion() {
                    const respuesta = await fetch('/informacion');
                    const datos = await respuesta.json();
                    document.getElementById('resultado').innerHTML = \`
                        <h3>Información de Seguridad</h3>

                        <p><b>Motivo:</b> \${datos.motivo}</p>

                        <p><b>Código Admin:</b> \${datos.admin}</p>

                        <p><b>Código Empleado:</b> \${datos.empleado}</p>

                        <p><b>Código Bodega:</b> \${datos.bodega}</p>
                    \`;}
            </script>
        </body>
        </html>
    `);
});

app.get("/informacion", (req, res) => {
    res.json({
        motivo:
            "Si los códigos se hacen públicos, personas no autorizadas podrían acceder a sistemas internos, modificar inventarios o visualizar información privada.",
        admin: process.env.CODIGO_ADMIN,
        empleado: process.env.CODIGO_EMPLEADO,
        bodega: process.env.CODIGO_BODEGA
    });
});

app.listen(process.env.PUERTO, () => {
    console.log(
        `Servidor ejecutándose en http://localhost:${process.env.PORT}`
    );
});