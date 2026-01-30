
import { DataSource } from 'typeorm';

const AppDataSource = new DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'EstiloUnico',
    synchronize: false,
});

const runSQL = async () => {
    try {
        await AppDataSource.initialize();
        console.log('🚀 Ejecutando SQL Manual...');

        // 1. Categoria
        await AppDataSource.query(`
      CREATE TABLE IF NOT EXISTS categoria (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL
      ) ENGINE=InnoDB;
    `);
        console.log('✅ Tabla categoria creada/verificada');

        // 2. Usuario
        await AppDataSource.query(`
      CREATE TABLE IF NOT EXISTS usuario (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        rol VARCHAR(255) NOT NULL DEFAULT 'VENDEDOR'
      ) ENGINE=InnoDB;
    `);
        console.log('✅ Tabla usuario creada/verificada');

        // 3. Inventario
        await AppDataSource.query(`
      CREATE TABLE IF NOT EXISTS inventario (
        id INT AUTO_INCREMENT PRIMARY KEY,
        cantidad INT NOT NULL,
        tipo_movimiento VARCHAR(255) NOT NULL,
        fecha DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        productoId INT,
        CONSTRAINT FK_inventario_producto FOREIGN KEY (productoId) REFERENCES producto(id) ON DELETE NO ACTION ON UPDATE NO ACTION
      ) ENGINE=InnoDB;
    `);
        console.log('✅ Tabla inventario creada/verificada');

        // 4. Relación Producto-Categoria
        await AppDataSource.query(`
      CREATE TABLE IF NOT EXISTS producto_categorias_categoria (
        productoId INT NOT NULL,
        categoriaId INT NOT NULL,
        PRIMARY KEY (productoId, categoriaId),
        INDEX IDX_pcc_producto (productoId),
        INDEX IDX_pcc_categoria (categoriaId),
        CONSTRAINT FK_pcc_producto FOREIGN KEY (productoId) REFERENCES producto(id) ON DELETE CASCADE,
        CONSTRAINT FK_pcc_categoria FOREIGN KEY (categoriaId) REFERENCES categoria(id) ON DELETE CASCADE
      ) ENGINE=InnoDB;
    `);
        console.log('✅ Tabla relación producto-categoria creada/verificada');

        const tables = await AppDataSource.query('SHOW TABLES');
        const tableNames = tables.map(t => Object.values(t)[0]);
        console.log('📊 LISTA FINAL DE TABLAS:', tableNames);

        await AppDataSource.destroy();
    } catch (error) {
        console.log('❌ Error:', error);
    }
};

runSQL();
