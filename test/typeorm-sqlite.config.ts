import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const sqliteTestConfig: TypeOrmModuleOptions = {
  type: 'better-sqlite3',
  database: ':memory:',
  synchronize: true,
  dropSchema: true,
  logging: false,
}