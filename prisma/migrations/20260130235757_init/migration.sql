-- CreateTable
CREATE TABLE "Producto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "marcar" TEXT,
    "descripcion" TEXT,
    "precio_compra" REAL NOT NULL DEFAULT 0,
    "precio_venta" REAL NOT NULL DEFAULT 0,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "aplicacion" TEXT,
    "imagen_url" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Producto_nombre_key" ON "Producto"("nombre");
