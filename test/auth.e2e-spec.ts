import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { App } from "supertest/types.js";
import { AppModule } from "./../src/app.module.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { sqliteTestConfig } from "./typeorm-sqlite.config.js";

describe("AuthController (e2e)", () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        AppModule,
        TypeOrmModule.forRoot(sqliteTestConfig),
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it("/auth/signup (POST) - should create a new user", () => {
    return request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200)
      .expect((res) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.email).toBe("test@example.com");
      });
  });

  it("/auth/signup (POST) - should reject duplicate email", async () => {
    await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200);

    return request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "test@example.com", password: "password123" })
      .expect(400);
  });

  it("/auth/login (POST) - should return access token for valid credentials", async () => {
    await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200);

    return request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200)
      .expect((res) => {
        expect(res.body.accessToken).toBeDefined();
        expect(res.body.user.email).toBe("test@example.com");
      });
  });

  it("/auth/login (POST) - should reject invalid credentials", () => {
    return request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "unknown@example.com", password: "password123" })
      .expect(401);
  });

  it("/auth/me (GET) - should return current user with valid token", async () => {
    await request(app.getHttpServer())
      .post("/auth/signup")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200);

    const login = await request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "test@example.com", password: "password123" })
      .expect(200);

    return request(app.getHttpServer())
      .get("/auth/me")
      .set("Authorization", `Bearer ${login.body.accessToken}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.email).toBe("test@example.com");
      });
  });

  it("/auth/me (GET) - should reject missing token", () => {
    return request(app.getHttpServer())
      .get("/auth/me")
      .expect(401);
  });

  afterEach(async () => {
    await app.close();
  });
});
