const database = require('sqlite3').verbose(); /* Trae la libreria sqlite3*/
const path = require('path');      /*trae el path de la libreria para construir rutas*/ 

const db = new database.Database(path.join(__dirname , ('negocio.db')));  /* por medio de ese codigo abre o crea la base de datos en database/negocio.db*/

module.exports = db; /*exporta la conexion para que otros archivos la usen */