CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER NOT NULL  PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE ,
    descripcion TEXT ,
    activa   INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS productos (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL UNIQUE,
    precio REAL,
    categoria_id  INTEGER REFERENCES categorias(id),
    disponible INTEGER DEFAULT 1,
    descripcion TEXT
);

CREATE TABLE IF NOT EXISTS pedidos (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT ,
    fecha TEXT NOT NULL,
    hora TEXT  NOT NULL,
    total REAL NOT NULL,
    estado TEXT NOT NULL
    
);

CREATE TABLE IF NOT EXISTS  detalle_pedido (
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    pedido_id INTEGER  REFERENCES pedidos(id),
    producto_id INTEGER REFERENCES productos(id),
    cantidad INTEGER NOT NULL,
    precio_unitario REAL NOT NULL,
    subtotal REAL 
);
