import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("exercise_secondary_muscles")
export class ExerciseSecondaryMuscle {
  @PrimaryColumn()
  exerciseId: string;

  @PrimaryColumn()
  muscle: string;
}
