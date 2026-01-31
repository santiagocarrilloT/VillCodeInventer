/*
  Warnings:

  - You are about to drop the column `marca` on the `Producto` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Producto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "marcar" TEXT,
    "descripcion" TEXT,
    "precio_compra" REAL NOT NULL DEFAULT 0,
    "precio_venta" REAL NOT NULL DEFAULT 0,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "aplicacion" TEXT,
    "imagen_url" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_Producto" ("activo", "aplicacion", "descripcion", "id", "imagen_url", "nombre", "precio_compra", "precio_venta", "stock") SELECT "activo", "aplicacion", "descripcion", "id", "imagen_url", "nombre", "precio_compra", "precio_venta", "stock" FROM "Producto";
DROP TABLE "Producto";
ALTER TABLE "new_Producto" RENAME TO "Producto";
CREATE UNIQUE INDEX "Producto_nombre_key" ON "Producto"("nombre");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
