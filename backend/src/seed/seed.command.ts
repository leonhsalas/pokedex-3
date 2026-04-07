import 'reflect-metadata';
import * as dotenv from 'dotenv';
dotenv.config();

import { AppDataSource } from '../database/data-source';
import { SeedService } from './seed.service';

async function bootstrap() {
  console.log('Connecting to database...');
  await AppDataSource.initialize();
  console.log('Connected ✓');

  const service = new SeedService(AppDataSource);
  await service.run();

  await AppDataSource.destroy();
  process.exit(0);
}

bootstrap().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
