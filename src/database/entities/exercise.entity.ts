import {
  Entity,
  PrimaryColumn,
  Column,
  OneToMany,
} from "typeorm";
import { ExercisePrimaryMuscle } from "./exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "./exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "./exercise-instruction.entity.js";
import { ExerciseImage } from "./exercise-image.entity.js";

@Entity("exercises")
export class Exercise {
  @PrimaryColumn({ type: "varchar" })
  id: string;

  @Column({ type: "varchar" })
  name: string;

  @Column({ type: "varchar", nullable: true })
  force: string | null;

  @Column({ type: "varchar" })
  level: string;

  @Column({ type: "varchar", nullable: true })
  mechanic: string | null;

  @Column({ type: "varchar", nullable: true })
  equipment: string | null;

  @OneToMany(
    () => ExercisePrimaryMuscle,
    (primaryMuscle) => primaryMuscle.exerciseId,
    { cascade: true },
  )
  primaryMuscles: ExercisePrimaryMuscle[];

  @OneToMany(
    () => ExerciseSecondaryMuscle,
    (secondaryMuscle) => secondaryMuscle.exerciseId,
    { cascade: true },
  )
  secondaryMuscles: ExerciseSecondaryMuscle[];

  @OneToMany(
    () => ExerciseInstruction,
    (instruction) => instruction.exerciseId,
    { cascade: true },
  )
  instructions: ExerciseInstruction[];

  @Column({ type: "varchar" })
  category: string;

  @OneToMany(
    () => ExerciseImage,
    (image) => image.exerciseId,
    { cascade: true },
  )
  images: ExerciseImage[];
}
