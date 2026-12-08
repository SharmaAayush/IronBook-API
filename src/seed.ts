import { NestFactory } from "@nestjs/core";
import { SeedModule } from "./seed/seed.module.js";

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedModule);
  await app.close();
}
await bootstrap();
