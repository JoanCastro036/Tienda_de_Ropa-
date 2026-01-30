import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class Marca {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    pais: string;

    // url_logo removed for simplicity

    @OneToMany('Producto', 'marca')
    productos: any[];
}
