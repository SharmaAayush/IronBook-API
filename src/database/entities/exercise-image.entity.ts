import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("exercise_images")
export class ExerciseImage {
  @PrimaryColumn()
  exerciseId: string;

  @PrimaryColumn()
  order: number;

  @Column()
  image: string;
}
