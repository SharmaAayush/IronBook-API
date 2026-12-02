import { Test, TestingModule } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { ExercisesService } from "./exercises.service.js";
import { Exercise } from "../database/entities/exercise.entity.js";

const mockExercise: Exercise = {
  id: "Ab_Crunch_Machine",
  name: "Ab Crunch Machine",
  force: "pull",
  level: "intermediate",
  mechanic: "isolation",
  equipment: "machine",
  primaryMuscles: ["abdominals"],
  secondaryMuscles: [],
  instructions: ["Step 1", "Step 2"],
  category: "strength",
  images: ["Ab_Crunch_Machine/0.jpg"],
};

const mockRepository = {
  createQueryBuilder: () => ({
    where: vi.fn().mockReturnThis(),
    andWhere: vi.fn().mockReturnThis(),
    skip: vi.fn().mockReturnThis(),
    take: vi.fn().mockReturnThis(),
    getManyAndCount: vi.fn().mockResolvedValue([[mockExercise], 1]),
  }),
  findOneBy: vi.fn().mockResolvedValue(mockExercise),
};

describe("ExercisesService", () => {
  let service: ExercisesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExercisesService,
        { provide: getRepositoryToken(Exercise), useValue: mockRepository },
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
