import "reflect-metadata"

import { DataSource } from "typeorm"
import { join } from "node:path"

const FOLDER_ENTITIES = join(process.cwd(), "src", "entities", "**/*{.js,.ts}");

export const AppDataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL!,
    schema: "public", // Aísla TypeORM del esquema neon_auth
    ssl: {
        rejectUnauthorized: false, // Requerido por Neon
    },
    migrations: ["src/migrations/*.ts"],
    entities: [FOLDER_ENTITIES],
    synchronize: false, // Mejor usar migraciones cuando convives con neon_auth
    logging: false,
})
