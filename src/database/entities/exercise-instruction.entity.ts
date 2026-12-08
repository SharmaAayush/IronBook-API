import { Entity, PrimaryColumn, Column } from "typeorm";

@Entity("exercise_instructions")
export class ExerciseInstruction {
  @PrimaryColumn()
  exerciseId: string;

  @PrimaryColumn()
  order: number;

  @Column()
  instruction: string;
}
