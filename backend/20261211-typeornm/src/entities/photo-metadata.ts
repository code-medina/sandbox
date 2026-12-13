import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToOne,
    JoinColumn,
} from "typeorm"
import { Photo } from "./photo.js"

@Entity()
export class PhotoMetadata {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ type: "int" })
    height!: number

    @Column({ type: "int" })
    width!: number

    @Column({ type: "varchar" })
    orientation!: string

    @Column({ type: "boolean" })
    compressed!: boolean

    @Column({ type: "varchar" })
    comment!: string

    @OneToOne(() => Photo)
    @JoinColumn()
    photo!: Photo
}
