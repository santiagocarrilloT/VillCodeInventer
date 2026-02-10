import { prismaClient } from "../../../lib/prisma.js";
export declare class ProductoController {
    private prisma;
    constructor(prisma: typeof prismaClient);
    createProduct(data: any): Promise<{
        success: boolean;
        data: {
            nombre: string;
            marcar: string | null;
            descripcion: string | null;
            precio_compra: number;
            precio_venta: number;
            stock: number;
            aplicacion: string | null;
            imagen_url: string;
            activo: boolean;
            id: number;
        } | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    updateProduct(ids: number[], data: any): Promise<{
        success: boolean;
        data: import("../../../generated/prisma/internal/prismaNamespace.js").BatchPayload | undefined;
        error?: never;
    } | {
        success: boolean;
        error: any;
        data?: never;
    }>;
    deleteProduct(ids: number[]): Promise<{
        success: boolean;
        data: import("../../../generated/prisma/internal/prismaNamespace.js").BatchPayload | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    activeProduct(id: number[]): Promise<{
        success: boolean;
        data: import("../../../generated/prisma/internal/prismaNamespace.js").BatchPayload | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    getAllProducts(): Promise<{
        success: boolean;
        data: {
            nombre: string;
            marcar: string | null;
            descripcion: string | null;
            precio_compra: number;
            precio_venta: number;
            stock: number;
            aplicacion: string | null;
            imagen_url: string;
            activo: boolean;
            id: number;
        }[] | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    getProductById(id: number): Promise<{
        success: boolean;
        data: {
            nombre: string;
            marcar: string | null;
            descripcion: string | null;
            precio_compra: number;
            precio_venta: number;
            stock: number;
            aplicacion: string | null;
            imagen_url: string;
            activo: boolean;
            id: number;
        } | null | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    searchProductsContains(query: string): Promise<{
        success: boolean;
        data: {
            nombre: string;
            marcar: string | null;
            descripcion: string | null;
            precio_compra: number;
            precio_venta: number;
            stock: number;
            aplicacion: string | null;
            imagen_url: string;
            activo: boolean;
            id: number;
        }[] | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
    searchProduct(query: string): Promise<{
        success: boolean;
        data: {
            nombre: string;
            marcar: string | null;
            descripcion: string | null;
            precio_compra: number;
            precio_venta: number;
            stock: number;
            aplicacion: string | null;
            imagen_url: string;
            activo: boolean;
            id: number;
        }[] | undefined;
        error?: never;
    } | {
        success: boolean;
        error: string;
        data?: never;
    }>;
}
//# sourceMappingURL=ProductoController.d.ts.map