import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPhotoFavorite1797088436239 implements MigrationInterface {
    name = 'AddPhotoFavorite1797088436239'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" ADD "favorite" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "favorite"`);
    }

}
