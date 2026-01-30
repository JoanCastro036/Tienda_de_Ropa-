
import { DataSource } from 'typeorm';

const AppDataSource = new DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'EstiloUnico',
    synchronize: false, // Solo lectura
});

AppDataSource.initialize()
    .then(async () => {
        console.log('✅ Verificando tablas...');
        const tables = await AppDataSource.query('SHOW TABLES');
        // Formatear salida para que sea muy clara en el log
        const tableNames = tables.map(t => Object.values(t)[0]);
        console.log('📋 LISTA DE TABLAS ENCONTRADAS:');
        console.log(JSON.stringify(tableNames, null, 2));
        await AppDataSource.destroy();
    })
    .catch((error) => console.log('❌ Error:', error));
