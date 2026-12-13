import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import morgan from 'morgan';
import { HttpExceptionFilter } from './common/filters/http-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalFilters(new HttpExceptionFilter());

  app.enableShutdownHooks();

  const port = Number(process.env.PORT ?? 3000);

  app.use(morgan('dev'));

  // Swagger configuration
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Task Manager API')
      .setDescription('Project and task management REST API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const documentFactory = () =>
      SwaggerModule.createDocument(app, config);

    SwaggerModule.setup('api/docs', app, documentFactory);
  }

  await app.listen(port);

  Logger.log(`Server running on port ${port}`, 'Bootstrap');
}

bootstrap();