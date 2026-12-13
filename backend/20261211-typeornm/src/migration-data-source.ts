import "reflect-metadata"
import { DataSource } from "typeorm"
import { join } from "node:path"

const FOLDER = join(process.cwd(), "src", "entities", "**/*{.js,.ts}")

export const MigrationDataSource = new DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL_UNPOOLED!,
    schema: "public",
    ssl: {
        rejectUnauthorized: false,
    },
    entities: [FOLDER],
    migrations: ["src/migrations/*.ts"],
})
