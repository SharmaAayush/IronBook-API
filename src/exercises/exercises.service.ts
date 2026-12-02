import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Exercise } from "../database/entities/exercise.entity.js";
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

    if (filters.primaryMuscles) {
      queryBuilder.andWhere(
        "',' || exercise.primaryMuscles || ',' LIKE :primaryMuscles",
        { primaryMuscles: `%,${filters.primaryMuscles},%` },
      );
    }

    if (filters.secondaryMuscles) {
      queryBuilder.andWhere(
        "',' || exercise.secondaryMuscles || ',' LIKE :secondaryMuscles",
        { secondaryMuscles: `%,${filters.secondaryMuscles},%` },
      );
    }

    const page = Math.max(filters.page ?? 1, 1);
    const perPage = Math.min(Math.max(filters.perPage ?? 20, 1), 100);
    queryBuilder.skip((page - 1) * perPage).take(perPage);

    const [items, total] = await queryBuilder.getManyAndCount();

    return {
      items: items.map((item) => this.toDto(item)),
      meta: {
        page,
        perPage,
        total,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  async findOne(id: string): Promise<ExerciseDto> {
    const exercise = await this.exerciseRepository.findOneBy({ id });
    if (!exercise) {
      throw new NotFoundException(`Exercise with ID "${id}" not found`);
    }
    return this.toDto(exercise);
  }

  private toDto(exercise: Exercise): ExerciseDto {
    return {
      id: exercise.id,
      name: exercise.name,
      force: exercise.force,
      level: exercise.level,
      mechanic: exercise.mechanic,
      equipment: exercise.equipment,
      primaryMuscles: exercise.primaryMuscles,
      secondaryMuscles: exercise.secondaryMuscles,
      instructions: exercise.instructions,
      category: exercise.category,
      images: exercise.images,
    };
  }
}
