
import { DataSource } from 'typeorm';
import { Marca } from './marcas/entities/marca.entity';
import { Producto } from './productos/entities/producto.entity';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Inventario } from './inventario/entities/inventario.entity';
import { Categoria } from './categorias/entities/categoria.entity';

const AppDataSource = new DataSource({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'EstiloUnico',
    entities: [Marca, Producto, Usuario, Inventario, Categoria],
    synchronize: false,
});

const seed = async () => {
    try {
        await AppDataSource.initialize();
        console.log('🌱 Iniciando Seed de Datos...');

        // 1. Usuarios
        const userRepo = AppDataSource.getRepository(Usuario);
        const admin = userRepo.create({
            username: 'admin',
            password: '123', // En un caso real, hashear la contraseña
            rol: 'ADMIN'
        });
        await userRepo.save(admin);
        console.log('✅ Usuario Admin creados');

        // 2. Marcas
        const marcaRepo = AppDataSource.getRepository(Marca);
        const ralphLauren = marcaRepo.create({
            nombre: 'Ralph Lauren',
            pais: 'USA',
            // url_logo removed
        });
        const nike = marcaRepo.create({
            nombre: 'Nike',
            pais: 'USA',
            // url_logo removed
        });
        await marcaRepo.save([ralphLauren, nike]);
        console.log('✅ Marcas creadas');

        // 3. Categorias
        const catRepo = AppDataSource.getRepository(Categoria);
        const ropa = catRepo.create({ nombre: 'Ropa' });
        const accesorios = catRepo.create({ nombre: 'Accesorios' });
        await catRepo.save([ropa, accesorios]);
        console.log('✅ Categorias creadas');

        // 4. Productos
        const prodRepo = AppDataSource.getRepository(Producto);

        // Polo Ralph Lauren
        const polo = prodRepo.create({
            nombre: 'Polo Slim Fit',
            descripcion: 'Polo clásico de piqué algodón',
            talla: 'M',
            color: 'Navy',
            precio: 89.99,
            stock: 50,
            marca: ralphLauren,
            marcaId: ralphLauren.id,
            categorias: [ropa]
        });

        // Gorra Nike
        const gorra = prodRepo.create({
            nombre: 'Gorra Legacy 91',
            descripcion: 'Gorra deportiva ajustable',
            talla: 'Unica',
            color: 'Negro',
            precio: 25.00,
            stock: 100,
            marca: nike,
            marcaId: nike.id,
            categorias: [accesorios]
        });

        await prodRepo.save([polo, gorra]);
        console.log('✅ Productos creados');

        // 5. Inventario (Entrada Inicial)
        const invRepo = AppDataSource.getRepository(Inventario);

        await invRepo.save({
            cantidad: 50,
            tipo_movimiento: 'ENTRADA',
            producto: polo
        });

        await invRepo.save({
            cantidad: 100,
            tipo_movimiento: 'ENTRADA',
            producto: gorra
        });

        console.log('✅ Inventario inicial registrado');
        console.log('🏁 SEED COMPLETADO CON ÉXITO 🏁');

        await AppDataSource.destroy();
    } catch (error) {
        console.log('❌ Error en Seed:', error);
    }
};

seed();
