import { Injectable, INestApplication, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import * as basicAuth from 'express-basic-auth';
import { apiReference } from '@scalar/nestjs-api-reference';
import helmet from 'helmet';
import { AuthModule } from '@/modules/auth/auth.module';
import { WidgetsModule } from '@/modules/widgets/widgets.module';

@Injectable()
export class SwaggerConfigService {
  private readonly logger = new Logger(SwaggerConfigService.name);

  setupSwagger(app: INestApplication, configService: ConfigService) {
    const isEnabled = configService.get<boolean>('swagger.enabled');
    if (!isEnabled) return;

    const backendUrl =
      configService.get<string>('backendUrl', { infer: true }) ?? '/';

    // --- Mobile Swagger
    const user = configService.get<string>('swagger.user.username') ?? 'admin';
    const pass =
      configService.get<string>('swagger.user.password') ?? 'admin@Shuru';

    const webMobileConfig = new DocumentBuilder()
      .setTitle('Shuru Web & Mobile API Development')
      .setDescription('API for Web & Mobile (Versions v1)')
      .setVersion('1.0.0')
      .setContact('Admin Shuru', '', 'admin@Shuru.com')
      .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      })
      .addGlobalParameters({
        name: 'x-timezone',
        in: 'header',
        description: 'Client timezone (e.g. Asia/Kolkata)',
        required: false,
        schema: {
          type: 'string',
        },
      })
      .addServer(`${backendUrl}`) // ✅ Base path for mobile APIs
      .build();

    const webMobileDoc = SwaggerModule.createDocument(app, webMobileConfig, {
      operationIdFactory: (controllerKey, methodKey) =>
        `${controllerKey}_${methodKey}`,
      include: [AuthModule, WidgetsModule],
      deepScanRoutes: true,
    });

    app.use(
      '/docs/web-mobile',
      basicAuth({
        challenge: true,
        users: { [user]: pass },
      }),
      helmet({
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'script-src': [
              "'self'",
              "'wasm-unsafe-eval'",
              'https://cdn.jsdelivr.net',
            ],
            'style-src': [
              "'self'",
              'https://cdn.jsdelivr.net',
              "'unsafe-inline'",
            ],
          },
        },
      }),
      apiReference({
        theme: 'default',
        darkMode: true,
        content: webMobileDoc,
        persistAuth: true,
      }),
    );

    SwaggerModule.setup('/docs/web-mobile', app, webMobileDoc, {
      jsonDocumentUrl: '/docs/web-mobile-json',
    });

    this.logger.log(`📗 Swagger Web & Mobile available at /docs/web-mobile`);
  }
}
