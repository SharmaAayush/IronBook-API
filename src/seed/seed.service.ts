import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Exercise } from "../database/entities/exercise.entity.js";
import * as fs from "fs";
import * as path from "path";

const EXERCISES_JSON_PATH = path.resolve(
  process.cwd(),
  "data",
  "exercises.json",
);

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(Exercise)
    private readonly exerciseRepository: Repository<Exercise>,
  ) {}

  async onModuleInit() {
    const count = await this.exerciseRepository.count();
    if (count === 0) {
      await this.seed();
    }
  }

  async seed(): Promise<void> {
    if (!fs.existsSync(EXERCISES_JSON_PATH)) {
      this.logger.warn(
        `Seed data not found at ${EXERCISES_JSON_PATH}. Run "pnpm run seed:download" first.`,
      );
      return;
    }

    const raw = fs.readFileSync(EXERCISES_JSON_PATH, "utf-8");
    const exercises: Exercise[] = JSON.parse(raw);

    await this.exerciseRepository.save(exercises);
    this.logger.log(`Seeded ${exercises.length} exercises.`);
  }
}
