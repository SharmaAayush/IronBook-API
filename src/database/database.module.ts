import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Exercise } from "./entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "./entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "./entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "./entities/exercise-instruction.entity.js";
import { ExerciseImage } from "./entities/exercise-image.entity.js";
import { User } from "./entities/user.entity.js";

const EXERCISE_ENTITIES = [
  Exercise,
  ExercisePrimaryMuscle,
  ExerciseSecondaryMuscle,
  ExerciseInstruction,
  ExerciseImage,
];

const USER_ENTITIES = [User];

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => {
        const dialect = config.get<string>('DB_DIALECT') ?? 'postgres';

        if (dialect === 'sqlite') {
          return {
            type: 'better-sqlite3',
            database: config.get<string>('TEST_DB_DATABASE') ?? ':memory:',
            synchronize: true,
            logging: false,
            entities: [...EXERCISE_ENTITIES, ...USER_ENTITIES],
          };
        }

        return {
          type: 'postgres',
          host: config.get<string>('DB_HOST') ?? 'localhost',
          port: parseInt(config.get<string>('DB_PORT') ?? '5432'),
          username: config.get<string>('DB_USERNAME'),
          password: config.get<string>('DB_PASSWORD'),
          database: config.get<string>('DB_DATABASE'),
          synchronize: false,
          logging: false,
          entities: [...EXERCISE_ENTITIES, ...USER_ENTITIES],
        };
      },
    }),
    TypeOrmModule.forFeature([Exercise]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
