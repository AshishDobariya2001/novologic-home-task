import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';
import helmet from 'helmet';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { CustomValidationPipe } from './framework/pipes/validation.pipe';
import { SwaggerConfigService } from './framework/services/swagger-config.service';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 3000;

  app.enableCors({
    origin: '*',
    credentials: true,
  });
  app.use(helmet());
  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new CustomValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const swaggerService = new SwaggerConfigService();
  swaggerService.setupSwagger(app, configService);

  await app.listen(port ?? 3000);
}
// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
