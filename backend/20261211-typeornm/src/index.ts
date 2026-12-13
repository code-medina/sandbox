import "reflect-metadata"
import { AppDataSource } from "./data-source.js"
import { ejemploCrud } from "./crud.js"

const bootstrasp = async () => {

    try {
        await AppDataSource.initialize()
    } catch (error) {
        console.log(error)
    }
}
await bootstrasp();
await ejemploCrud()