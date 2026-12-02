import {
  Controller,
  Get,
  Query,
  Param,
  NotFoundException,
} from "@nestjs/common";
import { ExercisesService } from "./exercises.service.js";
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

@Controller("exercises")
export class ExercisesController {
  constructor(private readonly exercisesService: ExercisesService) {}

  @Get()
  findAll(@Query() filters: ExerciseFilters) {
    return this.exercisesService.findAll(filters);
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<ExerciseDto> {
    try {
      return await this.exercisesService.findOne(id);
    } catch {
      throw new NotFoundException(`Exercise with ID "${id}" not found`);
    }
  }
}
