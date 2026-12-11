import { DataSource } from "typeorm";
import { Exercise } from "./database/entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "./database/entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "./database/entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "./database/entities/exercise-instruction.entity.js";
import { ExerciseImage } from "./database/entities/exercise-image.entity.js";
import { User } from "./database/entities/user.entity.js";
import { config } from "dotenv";
config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [
    Exercise,
    ExercisePrimaryMuscle,
    ExerciseSecondaryMuscle,
    ExerciseInstruction,
    ExerciseImage,
    User,
  ],
  migrations: ["dist/database/migrations/*.js"],
  synchronize: false,
});
