import {
  Entity,
  PrimaryColumn,
  Column,
} from "typeorm";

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

  @Column({
    type: "text",
    transformer: {
      from: (value: string) => (value ? value.split(",") : []),
      to: (value: string[]) => value.join(","),
    },
  })
  primaryMuscles: string[];

  @Column({
    type: "text",
    transformer: {
      from: (value: string) => (value ? value.split(",") : []),
      to: (value: string[]) => value.join(","),
    },
  })
  secondaryMuscles: string[];

  @Column({
    type: "text",
    transformer: {
      from: (value: string) => (value ? value.split(",") : []),
      to: (value: string[]) => value.join(","),
    },
  })
  instructions: string[];

  @Column({ type: "varchar" })
  category: string;

  @Column({
    type: "text",
    transformer: {
      from: (value: string) => (value ? value.split(",") : []),
      to: (value: string[]) => value.join(","),
    },
  })
  images: string[];
}
