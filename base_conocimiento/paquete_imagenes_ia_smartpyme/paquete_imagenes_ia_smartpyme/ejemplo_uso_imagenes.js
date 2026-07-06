import {
  imagenesSmartPyme,
  buscarImagenes,
  imagenesPorCategoria
} from "./manifest_imagenes.js";

console.log("Total de imágenes:", imagenesSmartPyme.length);

const recursosInventario = buscarImagenes("inventario");
console.log("Imágenes relacionadas con inventario:", recursosInventario);

const banners = imagenesPorCategoria("banners");
console.log("Banners disponibles:", banners);
