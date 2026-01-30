import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    app.enableCors({
      origin: '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      allowedHeaders: 'Content-Type, Accept',
    });
    const port = process.env.PORT ?? 3000;
    // Escuchar en 0.0.0.0 para aceptar cualquier conexión
    await app.listen(port, '0.0.0.0');
    console.log(`✅ Application is running on: http://localhost:${port}`);
  } catch (err) {
    console.error('❌ Error starting NestJS app:', err);
  }
}
bootstrap();
