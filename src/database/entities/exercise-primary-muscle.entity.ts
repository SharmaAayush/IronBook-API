import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("exercise_primary_muscles")
export class ExercisePrimaryMuscle {
  @PrimaryColumn()
  exerciseId: string;

  @PrimaryColumn()
  muscle: string;
}
