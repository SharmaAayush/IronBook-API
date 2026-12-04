import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateExercisesSchema1796238472658 implements MigrationInterface {
    name = 'CreateExercisesSchema1796238472658'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "exercise_primary_muscles" ("exerciseId" character varying NOT NULL, "muscle" character varying NOT NULL, CONSTRAINT "PK_ba14c11d0b5b1c3bea9fd1f90d3" PRIMARY KEY ("exerciseId", "muscle"))`);
        await queryRunner.query(`CREATE TABLE "exercise_secondary_muscles" ("exerciseId" character varying NOT NULL, "muscle" character varying NOT NULL, CONSTRAINT "PK_c6486990fc5d4dcb5100d5a1c07" PRIMARY KEY ("exerciseId", "muscle"))`);
        await queryRunner.query(`CREATE TABLE "exercise_instructions" ("exerciseId" character varying NOT NULL, "order" integer NOT NULL, "instruction" character varying NOT NULL, CONSTRAINT "PK_0f4e33128b661d47ee575780309" PRIMARY KEY ("exerciseId", "order"))`);
        await queryRunner.query(`CREATE TABLE "exercise_images" ("exerciseId" character varying NOT NULL, "order" integer NOT NULL, "image" character varying NOT NULL, CONSTRAINT "PK_9bf09c365dac6063fb0ac80b5c3" PRIMARY KEY ("exerciseId", "order"))`);
        await queryRunner.query(`CREATE TABLE "exercises" ("id" character varying NOT NULL, "name" character varying NOT NULL, "force" character varying, "level" character varying NOT NULL, "mechanic" character varying, "equipment" character varying, "category" character varying NOT NULL, CONSTRAINT "PK_c4c46f5fa89a58ba7c2d894e3c3" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "exercises"`);
        await queryRunner.query(`DROP TABLE "exercise_images"`);
        await queryRunner.query(`DROP TABLE "exercise_instructions"`);
        await queryRunner.query(`DROP TABLE "exercise_secondary_muscles"`);
        await queryRunner.query(`DROP TABLE "exercise_primary_muscles"`);
    }

}
