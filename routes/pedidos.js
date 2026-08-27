const express = require('express'); /*exportamos el express para poder utilziar rutas  */
const db = require('../database/db'); /*exportamos la base de datos para enlazar con la peticion */
const routes = express.Router();/*asignamos a routes el router que es un metodo de express */

routes.post("/pedidos" ,(req , res)=>{          /*desde la ruta pedidos hacemos el post para hacer la solicitud con una requerimiento  y una respuesta */
    const {total , productos , estado} = req.body;   /*como el front envia los datos , los alamcenamos en las vartiables por medio del req.body , req son laos datos enviados */
    const fecha = new Date().toLocaleDateString();  /*esto nos da la fecha exacta */
    const hora  = new Date().toLocaleTimeString();  /*esto nos da el tiempo exacto*/

    db.run("INSERT INTO pedidos (fecha , hora , total , estado ) VALUES ( ? , ? , ? , ?)",[fecha , hora ,total , estado ] , /*esto inserta los datos en la tabla pedidos  */ 
        function(err){   /*esto es como la respuesta que da  */
            if(err){
                return res.json({error: err.message}) /*si sale error envia un mensaje con el error  */
            }
            const lastID = this.lastID /*esto extrae el id del producto  */

            productos.forEach(producto => {  /*esto recorre el array traido , osea los productos insertados */
                db.run("INSERT INTO detalle_pedido (pedido_id , producto_id , cantidad , precio_unitario , subtotal) VALUES (? , ? , ? , ? , ?)", [lastID , producto.producto_id , producto.cantidad , producto.precio_unitario , producto.subtotal], /*esto inbserta los datos en la tabla detalle_pedido */
                function(err){  /*si hay un error  */
                    if(err){
                        res.json({error: err.message}) /*convierte el error en un json y lo muestra en un endpoint */
                    }
                }
            )
              
            });
            res.json({mensaje : 'pedido guardado', id : lastID});   /*si todo sale bien , lanza un mensaje covertido en json en un endpoint */
        }
    )
});

routes.get("/pedidos", (req , res)=>{  /*desde la carpeta pedidos recibe el requerimiento y se crea una funcion con la respuesta  */
    db.all("SELECT * FROM pedidos " , [], (err , rows)=>{ /*hace la solicitud sql de los datos */
        if(err) {
        return res.status(500).json({error:err.message});/*si sale mal envia el error port medio de un endpint */
        }
    res.json(rows) /*convierte  la res , que es el resultyado del select y lo convierte en un end point */
    }
    )
}
);

routes.get("/pedidos/:id",(req , res)=>{/*desde la tabla pedidos en el apartado id recibe el requerimiento y valida la respuesta */
    const id = req.params.id  /*conesto asignamos a una variable el id*/
    db.get("SELECT * FROM detalle_pedido WHERE id = ?", [id] ,(err ,  rows)=> /*la pedticion filtrada por id */
    {
        
        if(err){
            return res.status(500).json({erro: err.message}); /*si sale error envia un end point con el error */
        }
        res.json(rows) /*envia los datos convertidos en end point */

    })
})

module.exports = routes;  /*exporta las p[eticiones y el archivo a otras pesatanas para ser utilziados , enm el server por ejemplo] */