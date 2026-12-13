import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module.js';
import morgan from 'morgan';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();

  const port = Number(process.env.PORT ?? 3000);

  app.use(morgan('dev'));

  await app.listen(port);

  Logger.log(`Server running on port ${port}`, 'Bootstrap');
}

bootstrap();