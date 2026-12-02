import { DataSource } from "typeorm";
import { Exercise } from "./database/entities/exercise.entity.js";
import { config } from "dotenv";
config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Exercise],
  migrations: ["dist/database/migrations/*.js"],
  synchronize: false,
});
