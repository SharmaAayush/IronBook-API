import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateExercisesTable1796236983294 implements MigrationInterface {
    name = 'CreateExercisesTable1796236983294'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "exercises" ("id" character varying NOT NULL, "name" character varying NOT NULL, "force" character varying, "level" character varying NOT NULL, "mechanic" character varying, "equipment" character varying, "primaryMuscles" text NOT NULL, "secondaryMuscles" text NOT NULL, "instructions" text NOT NULL, "category" character varying NOT NULL, "images" text NOT NULL, CONSTRAINT "PK_c4c46f5fa89a58ba7c2d894e3c3" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "exercises"`);
    }

}
