const express = require('express');
const db = require('../database/db');

const routes = express.Router();


routes.get("/categorias" , (req , res) => {
    db.all("SELECT * FROM categorias" , [] , (err , rows) =>{
        if(err) {
            return res.status(500).json({error :err.message});
        }
        res.json(rows)
    } 
)
}

)

routes.post("/categorias" , (req , res)=>{
    const {nombre ,descripcion} = req.body;

    db.run("INSERT INTO categorias (nombre ,  descripcion) VALUES (? , ?)",[nombre , descripcion] ,
        function(err){
            if(err){
                return res.status(500).json({error : err.message});
            }  
            res.json({mensaje : "Categoria Guardada"})    
        }
        
    )
    }
)



module.exports = routes;