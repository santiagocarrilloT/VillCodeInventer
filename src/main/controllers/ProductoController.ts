import { prismaClient } from "../../../lib/prisma.js";

// Controlador para manejar las operaciones relacionadas con los productos
export class ProductoController {
    private prisma: typeof prismaClient | undefined;

    //Constructor de la clase
    constructor (prisma: typeof prismaClient){}

    //Método para crear un producto
    async createProduct(data: any){
        try {
            const newProduct = await this.prisma?.producto.create({
                data: {
                    nombre: data.nombre,
                    marcar: data.marca || "",
                    descripcion: data.descripcion || "",
                    precio_compra: data.precio_compra || 0.0,
                    precio_venta: data.precio_venta || 0.0,
                    stock: data.stock || 0,
                    aplicacion: data.aplicacion || "",
                    imagen_url: data.imagen_url,
                    activo: true
                }
            });
            return {success: true, data: newProduct};
        } catch (error: any) {
            return {success: false, error: "Error al crear el producto."};
        }
    }

    //Método para actualizar un producto (Se permite actualizar varios productos a la vez)
    async updateProduct(ids: number[], data: any){
        try {
            const product = await this.prisma?.producto.updateMany({
                where: {
                    id: {
                        in: ids
                    },
                },
                data: {
                    nombre: data.nombre,
                    marcar: data.marca || "",
                    descripcion: data.descripcion || "",
                    precio_compra: data.precio_compra || 0.0,
                    precio_venta: data.precio_venta || 0.0,
                    stock: data.stock || 0,
                    aplicacion: data.aplicacion || "",
                    imagen_url: data.imagen_url,
                    activo: data.activo
                }
            });

            return {success: true, data: product};
        } catch (error: any) {
            
            //Capturar el error y devolverlo P2002
            if (error.code === 'P2002') {
                return {success: false, error: "Ya existe un producto con ese nombre."};
            }

            return {success: false, error: error};
        }
    }

    //Método para eliminar el producto (eliminación lógica) (se permite eliminar varios productos a la vez)
    async deleteProduct(ids: number[]){
        try {
            const product = await this.prisma?.producto.updateMany({
                where: {
                    id: {
                        in: ids
                    },
                },
                data: {
                    activo: false
                }
            });
            return {success: true, data: product};
        } catch (error: any) {
            return {success: false, error: "Error al eliminar el producto."};
        }
    } 

    //Método para recuperar productos inactivos
    async activeProduct(id: number[]){
        try {
            const products = await this.prisma?.producto.updateMany({
                where: { 
                    AND: [
                        {id: {in: id}},
                        {activo: false},
                    ]
                 },
                data: { activo: true}
            });
            return ({success: true, data: products});
        } catch (error: any) {
            return ({success: false, error: "Error al intentar recuperar los productos."});
        }
    }

    // Métodos para obtener todos los productos
    async getAllProducts(){
        try {
            const products = await this.prisma?.producto.findMany({
                where: {
                    activo: true
                },
                orderBy: {
                    nombre: 'asc'
                }
            });
            return {success: true, data: products};
        } catch (error: any) {
            return {success: false, error: "Error al obtener los productos."};
        }
    }

    //Métodos para obtener un producto por su ID
    async getProductById(id: number){
        try {
            const product = await this.prisma?.producto.findUnique({
                where: {id}
            });
            return ({success: true, data: product});
        } catch (error: any) {
            return ({success: false, error: "Error al obtener los productos."});
        }
    }

    //Método para buscar productos que contengan parte de un nombre, marca, descripcion y aplicación
    async searchProductsContains(query: string){
        try {
            const products = await this.prisma?.producto.findMany({
                where: {
                    AND: [
                        {
                            OR: [
                                { nombre: {contains: query} },
                                { marcar: {contains: query} },
                                { descripcion: {contains: query} },
                                { aplicacion: {contains: query} }
                            ]
                        }, 
                        { activo: true}
                    ]
                },
                orderBy: {
                    nombre: 'asc'
                }
            });
            return ({success: true, data: products});
            
        } catch (error: any) {
            return ({success: false, error: "Error al buscar los productos."});
        }
    }

    //Método para buscar productos por nombre, marca, descripcion y aplicación
    async searchProduct(query: string){
        try {
            const products = await this.prisma?.producto.findMany({
                where: {
                    AND: [
                        {
                            OR: [
                                { nombre: query },
                                { marcar: query },
                                { descripcion: query },
                                { aplicacion: query }
                            ]
                        },
                    ]
                }
            });
            return ({success: true, data: products});
            
        } catch (error: any) {
            return ({success: false, error: "Error al buscar los productos."});
        }
    }
}