export class CreateProductoDto {
    nombre: string;
    descripcion: string;
    talla: string;
    color: string;
    precio: number;
    stock: number;
    estado?: string;
    marcaId: number;
}
