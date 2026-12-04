import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, In } from "typeorm";
import { Exercise } from "../database/entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "../database/entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "../database/entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "../database/entities/exercise-instruction.entity.js";
import { ExerciseImage } from "../database/entities/exercise-image.entity.js";
import { ExerciseDto } from "./exercises.dto.js";

export interface ExerciseFilters {
  search?: string;
  category?: string;
  level?: string;
  equipment?: string;
  force?: string;
  mechanic?: string;
  primaryMuscles?: string;
  secondaryMuscles?: string;
  page?: number;
  perPage?: number;
}

@Injectable()
export class ExercisesService {
  constructor(
    @InjectRepository(Exercise)
    private readonly exerciseRepository: Repository<Exercise>,
    @InjectRepository(ExercisePrimaryMuscle)
    private readonly primaryMuscleRepository: Repository<ExercisePrimaryMuscle>,
    @InjectRepository(ExerciseSecondaryMuscle)
    private readonly secondaryMuscleRepository: Repository<ExerciseSecondaryMuscle>,
    @InjectRepository(ExerciseInstruction)
    private readonly instructionRepository: Repository<ExerciseInstruction>,
    @InjectRepository(ExerciseImage)
    private readonly imageRepository: Repository<ExerciseImage>,
  ) {}

  async findAll(filters: ExerciseFilters) {
    const queryBuilder = this.exerciseRepository.createQueryBuilder("exercise");

    if (filters.search) {
      queryBuilder.where("exercise.name LIKE :search", {
        search: `%${filters.search}%`,
      });
    }

    if (filters.category) {
      queryBuilder.andWhere("exercise.category = :category", {
        category: filters.category,
      });
    }

    if (filters.level) {
      queryBuilder.andWhere("exercise.level = :level", {
        level: filters.level,
      });
    }

    if (filters.equipment) {
      queryBuilder.andWhere("exercise.equipment = :equipment", {
        equipment: filters.equipment,
      });
    }

    if (filters.force) {
      queryBuilder.andWhere("exercise.force = :force", {
        force: filters.force,
      });
    }

    if (filters.mechanic) {
      queryBuilder.andWhere("exercise.mechanic = :mechanic", {
        mechanic: filters.mechanic,
      });
    }

    const page = Math.max(filters.page ?? 1, 1);
    const perPage = Math.min(Math.max(filters.perPage ?? 20, 1), 100);
    queryBuilder.skip((page - 1) * perPage).take(perPage);

    const [items, total] = await queryBuilder.getManyAndCount();

    if (items.length === 0) {
      return {
        items: [],
        meta: { page, perPage, total, totalPages: 0 },
      };
    }

    const exerciseIds = items.map((item) => item.id);

    const [primaryMuscles, secondaryMuscles, instructions, images] =
      await Promise.all([
        this.primaryMuscleRepository.find({
          where: { exerciseId: In(exerciseIds) },
        }),
        this.secondaryMuscleRepository.find({
          where: { exerciseId: In(exerciseIds) },
        }),
        this.instructionRepository.find({
          where: { exerciseId: In(exerciseIds) },
          order: { order: "ASC" },
        }),
        this.imageRepository.find({
          where: { exerciseId: In(exerciseIds) },
          order: { order: "ASC" },
        }),
      ]);

    const primaryMusclesMap = this.groupBy(primaryMuscles, "exerciseId");
    const secondaryMusclesMap = this.groupBy(secondaryMuscles, "exerciseId");
    const instructionsMap = this.groupBy(instructions, "exerciseId");
    const imagesMap = this.groupBy(images, "exerciseId");

    return {
      items: items.map((item) => this.toDto(item, primaryMusclesMap, secondaryMusclesMap, instructionsMap, imagesMap)),
      meta: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async findOne(id: string): Promise<ExerciseDto> {
    const exercise = await this.exerciseRepository.findOne({
      where: { id },
    });
    if (!exercise) {
      throw new NotFoundException(`Exercise with ID "${id}" not found`);
    }

    const [primaryMuscles, secondaryMuscles, instructions, images] =
      await Promise.all([
        this.primaryMuscleRepository.find({
          where: { exerciseId: id },
        }),
        this.secondaryMuscleRepository.find({
          where: { exerciseId: id },
        }),
        this.instructionRepository.find({
          where: { exerciseId: id },
          order: { order: "ASC" },
        }),
        this.imageRepository.find({
          where: { exerciseId: id },
          order: { order: "ASC" },
        }),
      ]);

    return this.toDto(
      exercise,
      { [id]: primaryMuscles },
      { [id]: secondaryMuscles },
      { [id]: instructions },
      { [id]: images },
    );
  }

  private groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
    return items.reduce((acc, item) => {
      const k = String(item[key]);
      if (!acc[k]) acc[k] = [];
      acc[k].push(item);
      return acc;
    }, {} as Record<string, T[]>);
  }

  private toDto(
    exercise: Exercise,
    primaryMusclesMap: Record<string, ExercisePrimaryMuscle[]>,
    secondaryMusclesMap: Record<string, ExerciseSecondaryMuscle[]>,
    instructionsMap: Record<string, ExerciseInstruction[]>,
    imagesMap: Record<string, ExerciseImage[]>,
  ): ExerciseDto {
    return {
      id: exercise.id,
      name: exercise.name,
      force: exercise.force,
      level: exercise.level,
      mechanic: exercise.mechanic,
      equipment: exercise.equipment,
      primaryMuscles: (primaryMusclesMap[exercise.id] ?? []).map((m) => m.muscle),
      secondaryMuscles: (secondaryMusclesMap[exercise.id] ?? []).map((m) => m.muscle),
      instructions: (instructionsMap[exercise.id] ?? [])
        .sort((a, b) => a.order - b.order)
        .map((i) => i.instruction),
      category: exercise.category,
      images: (imagesMap[exercise.id] ?? [])
        .sort((a, b) => a.order - b.order)
        .map((i) => i.image),
    };
  }
}
