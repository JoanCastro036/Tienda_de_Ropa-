import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Usuario {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    username: string;

    @Column()
    password: string; // En producción debería ir hasheada

    @Column({ default: 'VENDEDOR' })
    rol: string;
}
