import { Test, TestingModule } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { ExercisesService } from "./exercises.service.js";
import { Exercise } from "../database/entities/exercise.entity.js";
import { ExercisePrimaryMuscle } from "../database/entities/exercise-primary-muscle.entity.js";
import { ExerciseSecondaryMuscle } from "../database/entities/exercise-secondary-muscle.entity.js";
import { ExerciseInstruction } from "../database/entities/exercise-instruction.entity.js";
import { ExerciseImage } from "../database/entities/exercise-image.entity.js";

const mockExercise: Exercise = {
  id: "Ab_Crunch_Machine",
  name: "Ab Crunch Machine",
  force: "pull",
  level: "intermediate",
  mechanic: "isolation",
  equipment: "machine",
  primaryMuscles: [{ exerciseId: "Ab_Crunch_Machine", muscle: "abdominals" }],
  secondaryMuscles: [],
  instructions: [
    { exerciseId: "Ab_Crunch_Machine", order: 0, instruction: "Step 1" },
    { exerciseId: "Ab_Crunch_Machine", order: 1, instruction: "Step 2" },
  ],
  category: "strength",
  images: [{ exerciseId: "Ab_Crunch_Machine", order: 0, image: "Ab_Crunch_Machine/0.jpg" }],
};

const mockPrimaryMuscleRepository = {
  find: vi.fn().mockResolvedValue([]),
};
const mockSecondaryMuscleRepository = {
  find: vi.fn().mockResolvedValue([]),
};
const mockInstructionRepository = {
  find: vi.fn().mockResolvedValue([]),
};
const mockImageRepository = {
  find: vi.fn().mockResolvedValue([]),
};

const mockRepository = {
  createQueryBuilder: () => ({
    where: vi.fn().mockReturnThis(),
    andWhere: vi.fn().mockReturnThis(),
    skip: vi.fn().mockReturnThis(),
    take: vi.fn().mockReturnThis(),
    getManyAndCount: vi.fn().mockResolvedValue([[mockExercise], 1]),
  }),
  findOne: vi.fn().mockResolvedValue(mockExercise),
};

describe("ExercisesService", () => {
  let service: ExercisesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercisesService,
        { provide: getRepositoryToken(Exercise), useValue: mockRepository },
            { provide: getRepositoryToken(ExercisePrimaryMuscle), useValue: mockPrimaryMuscleRepository },
            { provide: getRepositoryToken(ExerciseSecondaryMuscle), useValue: mockSecondaryMuscleRepository },
            { provide: getRepositoryToken(ExerciseInstruction), useValue: mockInstructionRepository },
            { provide: getRepositoryToken(ExerciseImage), useValue: mockImageRepository },
          ],
        }).compile();

    service = module.get<ExercisesService>(ExercisesService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should return exercises with filters", async () => {
    const result = await service.findAll({ search: "crunch", page: 1, perPage: 10 });
    expect(result.items).toHaveLength(1);
    expect(result.items[0].id).toBe("Ab_Crunch_Machine");
    expect(result.meta.total).toBe(1);
  });

  it("should return a single exercise by id", async () => {
    const result = await service.findOne("Ab_Crunch_Machine");
    expect(result.id).toBe("Ab_Crunch_Machine");
  });
});
