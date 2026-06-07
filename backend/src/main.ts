import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Разрешаем запросы с фронтенда
  app.enableCors({
    origin: 'http://localhost:3001',
    credentials: true,
  });

  // Включаем валидацию данных глобально
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(3000);
  console.log('Backend запущен на http://localhost:3000');
}

bootstrap();