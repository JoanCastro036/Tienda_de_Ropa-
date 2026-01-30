import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MarcasModule } from './marcas/marcas.module';
import { ProductosModule } from './productos/productos.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { InventarioModule } from './inventario/inventario.module';
import { CategoriasModule } from './categorias/categorias.module';


import { Marca } from './marcas/entities/marca.entity';
import { Producto } from './productos/entities/producto.entity';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Inventario } from './inventario/entities/inventario.entity';
import { Categoria } from './categorias/entities/categoria.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'EstiloUnico',
      entities: [Marca, Producto, Usuario, Inventario, Categoria],
      synchronize: false, // Desactivar para evitar conflictos con tablas existentes
      logging: true,
    }),
    MarcasModule,
    ProductosModule,
    UsuariosModule,
    InventarioModule,
    CategoriasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
