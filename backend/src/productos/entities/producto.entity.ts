import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Marca } from '../../marcas/entities/marca.entity';
import { Categoria } from '../../categorias/entities/categoria.entity';

@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    descripcion: string;

    @Column()
    talla: string;

    @Column()
    color: string;

    @Column('decimal')
    precio: number;

    @Column('int')
    stock: number;

    @Column({ default: 'DISPONIBLE' })
    estado: string;

    @CreateDateColumn()
    fecha_creacion: Date;

    @ManyToOne(() => Marca, (marca) => marca.productos)
    marca: Marca;

    @Column()
    marcaId: number;

    @ManyToMany(() => Categoria)
    @JoinTable()
    categorias: Categoria[];
}
