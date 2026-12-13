import { AppDataSource } from "./data-source.js";
import { PhotoMetadata } from "./entities/photo-metadata.js";
import { Photo } from "./entities/photo.js";

export const ejemploCrud=async ()=>{

    const photoRepository = AppDataSource.getRepository(Photo)
const metadataRepository = AppDataSource.getRepository(PhotoMetadata)

// 1. CREATE (Crear y guardar una foto + su metadata)
const photo = photoRepository.create({
    name: "Atardecer en Buenos Aires",
    description: "Foto tomada desde la costanera",
    filename: "atardecer.jpg",
    views: 0,
    isPublished: true,
})
await photoRepository.save(photo)

// Guardar su relación OneToOne
const metadata = metadataRepository.create({
    height: 1080,
    width: 1920,
    orientation: "landscape",
    compressed: true,
    comment: "Cámara principal",
    photo: photo, // Asocia la foto recién guardada
})
await metadataRepository.save(metadata)

// 2. READ (Leer registros)
// Traer todas las fotos publicadas
const publishedPhotos = await photoRepository.find({
    where: { isPublished: true },
})

// Traer una sola foto por ID (junto con su metadata si definiste la relación bidireccional)
const singlePhoto = await photoRepository.findOne({
    where: { id: photo.id },
    // relations: { metadata: true }, // Descomenta si agregaste @OneToOne en Photo
})

// 3. UPDATE (Actualizar un registro)
if (singlePhoto) {
    singlePhoto.views += 1
    await photoRepository.save(singlePhoto)
}
// Alternativa directa sin buscar primero:
// await photoRepository.update({ id: 1 }, { isPublished: false })

// 4. DELETE (Eliminar un registro)
// Nota: Si tiene metadata asociada con FK, borra primero la metadata o configura onDelete: "CASCADE"
/* await metadataRepository.delete({ id: metadata.id })
await photoRepository.delete({ id: photo.id }) */

}
