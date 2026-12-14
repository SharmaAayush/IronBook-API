import { Test, TestingModule } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { ConfigService } from "@nestjs/config";
import { AuthService } from "./auth.service.js";
import { User } from "../database/entities/user.entity.js";

const mockHash = vi.fn();
const mockCompare = vi.fn();
const mockSign = vi.fn();
const mockVerify = vi.fn();

vi.mock("bcrypt", () => ({
  hash: (...args: any[]) => mockHash(...args),
  compare: (...args: any[]) => mockCompare(...args),
}));

vi.mock("jsonwebtoken", () => ({
  default: {
    sign: (...args: any[]) => mockSign(...args),
    verify: (...args: any[]) => mockVerify(...args),
  },
  sign: (...args: any[]) => mockSign(...args),
  verify: (...args: any[]) => mockVerify(...args),
}));

const mockUserRepository = {
  findOne: vi.fn(),
  create: vi.fn(),
  save: vi.fn(),
};

const mockConfigService = {
  get: vi.fn((key: string) => {
    const env: Record<string, string> = {
      JWT_SECRET: "test-secret",
      JWT_EXPIRES_IN: "1h",
      ENABLE_SIGNUPS: "true",
    };
    return env[key];
  }),
};

describe("AuthService", () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    vi.clearAllMocks();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("signup", () => {
    it("should create a new user with hashed password", async () => {
      mockUserRepository.findOne.mockResolvedValue(null);
      mockUserRepository.create.mockImplementation((dto: any) => dto);
      mockUserRepository.save.mockResolvedValue({
        id: "user-1",
        email: "test@example.com",
        password: "hashed",
      });
      mockHash.mockResolvedValue("hashed");

      const user = await service.signup("test@example.com", "password123");

      expect(user.email).toBe("test@example.com");
      expect(mockHash).toHaveBeenCalledWith("password123", 10);
      expect(mockUserRepository.create).toHaveBeenCalledWith({
        id: expect.any(String),
        email: "test@example.com",
        password: "hashed",
      });
      expect(mockUserRepository.save).toHaveBeenCalled();
    });

    it("should throw if user already exists", async () => {
      mockUserRepository.findOne.mockResolvedValue({
        id: "user-1",
        email: "test@example.com",
        password: "hashed",
      } as User);

      await expect(
        service.signup("test@example.com", "password123"),
      ).rejects.toThrow("User with this email already exists");
    });

    it("should throw if signups are disabled", async () => {
      mockConfigService.get = vi.fn((key: string) => {
        if (key === "ENABLE_SIGNUPS") return false;
        if (key === "JWT_SECRET") return "test-secret";
        if (key === "JWT_EXPIRES_IN") return "1h";
        return undefined;
      });

      await expect(
        service.signup("test@example.com", "password123"),
      ).rejects.toThrow("Signups are currently disabled");
    });
  });

  describe("login", () => {
    it("should return access token for valid credentials", async () => {
      const user = {
        id: "user-1",
        email: "test@example.com",
        password: "hashed",
      } as User;

      mockUserRepository.findOne.mockResolvedValue(user);
      mockCompare.mockResolvedValue(true);
      mockSign.mockReturnValue("token");

      const result = await service.login("test@example.com", "password123");

      expect(result.accessToken).toBe("token");
      expect(result.user.id).toBe("user-1");
      expect(mockCompare).toHaveBeenCalledWith("password123", "hashed");
      expect(mockSign).toHaveBeenCalledWith(
        { sub: "user-1", email: "test@example.com" },
        "test-secret",
        { expiresIn: "1h" },
      );
    });

    it("should throw for invalid email", async () => {
      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(
        service.login("test@example.com", "password123"),
      ).rejects.toThrow("Invalid email or password");
    });

    it("should throw for invalid password", async () => {
      const user = {
        id: "user-1",
        email: "test@example.com",
        password: "hashed",
      } as User;

      mockUserRepository.findOne.mockResolvedValue(user);
      mockCompare.mockResolvedValue(false);

      await expect(
        service.login("test@example.com", "wrong-password"),
      ).rejects.toThrow("Invalid email or password");
    });
  });

  describe("signToken", () => {
    it("should sign a JWT token", () => {
      mockSign.mockReturnValue("token");

      const token = service.signToken("user-1", "test@example.com");

      expect(token).toBe("token");
      expect(mockSign).toHaveBeenCalledWith(
        { sub: "user-1", email: "test@example.com" },
        "test-secret",
        { expiresIn: "1h" },
      );
    });
  });

  describe("verifyToken", () => {
    it("should verify and return token payload", () => {
      mockVerify.mockReturnValue({
        sub: "user-1",
        email: "test@example.com",
      });

      const payload = service.verifyToken("token");

      expect(payload.sub).toBe("user-1");
      expect(payload.email).toBe("test@example.com");
    });
  });

  describe("validateUser", () => {
    it("should return user by id", async () => {
      const user = { id: "user-1", email: "test@example.com" } as User;
      mockUserRepository.findOne.mockResolvedValue(user);

      const result = await service.validateUser("user-1");

      expect(result).toEqual(user);
    });

    it("should return null if user not found", async () => {
      mockUserRepository.findOne.mockResolvedValue(null);

      const result = await service.validateUser("missing");

      expect(result).toBeNull();
    });
  });
});
