import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { SeedModule } from './seed/seed.module.js';
import { MediaController } from './media/media.controller.js';
import { ExercisesModule } from './exercises/exercises.module.js';

@Module({
  imports: [DatabaseModule, SeedModule, ExercisesModule],
  controllers: [AppController, MediaController],
  providers: [AppService],
})
export class AppModule {}
