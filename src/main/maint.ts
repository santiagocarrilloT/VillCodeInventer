import { prismaClient } from '../../lib/prisma.js';

async function main() {
  const product = await prismaClient.producto.create({
    data: {
        nombre: 'Nuevo Producto3r',
        marcar: 'Marca Xdvsv',
        descripcion: 'Descripción del producto wrythr',
        precio_compra: 140.00,
        precio_venta: 160.00,
        stock: 25,
        aplicacion: 'Aplicación de prueba 134',
        imagen_url: 'https://ejemplo.com/imagen.jpg'
    }
  });
  console.log('Producto creado:', product);
}

main() 