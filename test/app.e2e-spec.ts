import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('should return a formatted 404 response', async () => {
    const response = await request(app.getHttpServer())
      .get('/test-error')
      .expect(404);

    expect(response.body).toMatchObject({
      success: false,
      statusCode: 404,
      message: 'Cannot GET /test-error',
      path: '/test-error',
    });

    expect(response.body.timestamp).toBeDefined();
  });

  afterEach(async () => {
    await app.close();
  });
});
