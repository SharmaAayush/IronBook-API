import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Exercise } from "./entities/exercise.entity.js";

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): TypeOrmModuleOptions => {
        const dialect = config.get<string>('DB_DIALECT') ?? 'postgres';

        if (dialect === 'sqlite') {
          return {
            type: 'better-sqlite3',
            database: config.get<string>('TEST_DB_DATABASE') ?? ':memory:',
            synchronize: true,
            logging: false,
            entities: [Exercise],
          };
        }

        return {
          type: 'postgres',
          host: config.get<string>('DB_HOST') ?? 'localhost',
          port: parseInt(config.get<string>('DB_PORT') ?? '5432'),
          username: config.get<string>('DB_USERNAME'),
          password: config.get<string>('DB_PASSWORD'),
          database: config.get<string>('DB_DATABASE'),
          synchronize: false,
          logging: false,
          entities: [Exercise],
        };
      },
    }),
    TypeOrmModule.forFeature([Exercise]),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
