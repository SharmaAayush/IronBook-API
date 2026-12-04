import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ExercisesController } from "./exercises.controller.js";
import { ExercisesService } from "./exercises.service.js";
import { Exercise } from "../database/entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "../database/entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "../database/entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "../database/entities/exercise-instruction.entity.js";
import { ExerciseImage } from "../database/entities/exercise-image.entity.js";

@Module({
  imports: [
    DatabaseModule,
    TypeOrmModule.forFeature([
      Exercise,
      ExercisePrimaryMuscle,
      ExerciseSecondaryMuscle,
      ExerciseInstruction,
      ExerciseImage,
    ]),
  ],
  controllers: [ExercisesController],
  providers: [ExercisesService],
  exports: [ExercisesService],
})
export class ExercisesModule {}
