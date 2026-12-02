import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { App } from "supertest/types.js";
import { AppModule } from "./../src/app.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { sqliteTestConfig } from "./typeorm-sqlite.config.js";
import { Exercise } from "../src/database/entities/exercise.entity.js";
import { Repository } from "typeorm";
import { getRepositoryToken } from "@nestjs/typeorm";

describe("ExercisesController (e2e)", () => {
  let app: INestApplication<App>;
  let exerciseRepository: Repository<Exercise>;

  const seedExercise: Exercise = {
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

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        AppModule,
        TypeOrmModule.forRoot(sqliteTestConfig),
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    exerciseRepository = moduleFixture.get<Repository<Exercise>>(
      getRepositoryToken(Exercise),
    );
    await exerciseRepository.save(seedExercise);
    await app.init();
  });

  it("/exercises (GET) - should return all exercises", () => {
    return request(app.getHttpServer())
      .get("/exercises")
      .expect(200)
      .expect((res) => {
        expect(res.body.items).toHaveLength(1);
        expect(res.body.items[0].id).toBe("Ab_Crunch_Machine");
      });
  });

  it("/exercises (GET) - should filter by search", () => {
    return request(app.getHttpServer())
      .get("/exercises?search=Crunch")
      .expect(200)
      .expect((res) => {
        expect(res.body.items).toHaveLength(1);
      });
  });

  it("/exercises (GET) - should filter by category", () => {
    return request(app.getHttpServer())
      .get("/exercises?category=strength")
      .expect(200)
      .expect((res) => {
        expect(res.body.items).toHaveLength(1);
      });
  });

  it("/exercises/:id (GET) - should return a single exercise", () => {
    return request(app.getHttpServer())
      .get("/exercises/Ab_Crunch_Machine")
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBe("Ab_Crunch_Machine");
      });
  });

  it("/exercises/:id (GET) - should return 404 for missing exercise", () => {
    return request(app.getHttpServer())
      .get("/exercises/NonExistent")
      .expect(404);
  });

  afterEach(async () => {
    await app.close();
  });
});
