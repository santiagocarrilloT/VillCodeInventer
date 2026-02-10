import electron from 'electron';
const { app, BrowserWindow } = electron;
import { prismaClient } from '../../lib/prisma.js';
import path from 'path';
import { ProductoController } from './controllers/ProductoController.js';
let mainWindow = null;
//const productoController = new ProductoController(prismaClient);
/*async function main() {

  //Editar datos de un producto
  const data = {
    nombre: 'Producto Actualizado2',
    marca: 'Marca Actualizada2',
    descripcion: 'Descripción actualizada del producto',
    precio_compra: 150.0,
    precio_venta: 200.0,
    stock: 75,
    aplicacion: 'Aplicación actualizada del producto',
    imagen_url: 'http://example.com/imagen_actualizada.jpg',
    activo: true
  };

  /* productoController.searchProducts('Nuevo Producto').then(response => {
    const idProducto = [response?.data?.[0]?.id].filter((id): id is number => typeof id === 'number');

    if (idProducto.length === 0) {
      console.log('No se encontró el producto para actualizar');
      return;
    }

    productoController.updateProduct(idProducto, data).then(response => {
      console.log(response);
    });
    
  });
}
main() */
async function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            //preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        },
    });
    if (!app.isPackaged) {
        mainWindow.loadURL("http://localhost:5173/");
        mainWindow.webContents.openDevTools();
    }
    else {
        mainWindow.loadFile(path.join(__dirname, "../../renderer/index.html"));
    }
    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}
app.whenReady().then(() => {
    createWindow();
    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});
app.on('window-all-closed', () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
//# sourceMappingURL=main.js.map