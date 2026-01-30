import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Producto } from '../../productos/entities/producto.entity';

@Entity()
export class Inventario {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('int')
    cantidad: number;

    @Column()
    tipo_movimiento: string; // 'ENTRADA' o 'SALIDA'

    @CreateDateColumn()
    fecha: Date;

    @ManyToOne(() => Producto)
    producto: Producto;
}
