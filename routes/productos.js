const express = require('express');
const db = require('../database/db');


const routes = express.Router()



routes.get('/productos' , (req , res) =>{  /*get hace la peticion de el archivo productos pone un req y un res */
    db.all("SELECT * FROM productos" , [] , (err , rows)=>{ /* con el db.all se hace peticion de datos  , el [] son filtros pero no hay , el err es error y rows es filas*/
        if(err){
             return res.status(500).json({error :err.message});


        }
        
            res.json(rows);  /*la respuesta (res) es convertida en un json y se le asignan rows que son los datos */
        
    })
}),

routes.post('/productos' ,  (req , res) =>{
    const{nombre , precio , categoria_id , descripcion} = req.body
    db.run("INSERT INTO productos (nombre , precio , categoria_id , descripcion) VALUES ( ? ,? ,? ,?)",[nombre , precio , categoria_id , descripcion] , 
        function(err){
        if(err){
            return res.status(500).json({error:err.message});
        }
        res.json({mensaje : "producto guardado"})
    })
})


routes.put()
module.exports = routes;