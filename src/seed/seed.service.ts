import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Exercise } from "../database/entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "../database/entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "../database/entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "../database/entities/exercise-instruction.entity.js";
import { ExerciseImage } from "../database/entities/exercise-image.entity.js";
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
    const rawExercises: any[] = JSON.parse(raw);

    const exercises = rawExercises.map((raw) => {
      const exercise = new Exercise();
      exercise.id = raw.id;
      exercise.name = raw.name;
      exercise.force = raw.force ?? null;
      exercise.level = raw.level;
      exercise.mechanic = raw.mechanic ?? null;
      exercise.equipment = raw.equipment ?? null;
      exercise.category = raw.category;

      exercise.primaryMuscles = (raw.primaryMuscles ?? []).map(
        (muscle: string, index: number) => {
          const pm = new ExercisePrimaryMuscle();
          pm.exerciseId = raw.id;
          pm.muscle = muscle;
          return pm;
        },
      );

      exercise.secondaryMuscles = (raw.secondaryMuscles ?? []).map(
        (muscle: string, index: number) => {
          const sm = new ExerciseSecondaryMuscle();
          sm.exerciseId = raw.id;
          sm.muscle = muscle;
          return sm;
        },
      );

      exercise.instructions = (raw.instructions ?? []).map(
        (instruction: string, index: number) => {
          const ins = new ExerciseInstruction();
          ins.exerciseId = raw.id;
          ins.order = index;
          ins.instruction = instruction;
          return ins;
        },
      );

      exercise.images = (raw.images ?? []).map((image: string, index: number) => {
        const img = new ExerciseImage();
        img.exerciseId = raw.id;
        img.order = index;
        img.image = image;
        return img;
      });

      return exercise;
    });

    await this.exerciseRepository.save(exercises);
    this.logger.log(`Seeded ${exercises.length} exercises.`);
  }
}
