import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPhotoIA1797088856267 implements MigrationInterface {
    name = 'AddPhotoIA1797088856267'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" ADD "ia" text`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "photo" DROP COLUMN "ia"`);
    }

}
