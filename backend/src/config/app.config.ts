export default () =>
  ({
    appName: process.env.APP_NAME ?? 'NovoLogic Home Task',
    version: process.env.APP_VERSION ?? '1.0.0',
    backendUrl: process.env.BACKEND_URL ?? 'http://localhost:3000',
    port: parseInt(process.env.PORT!, 10) || 3000,
    env: process.env.NODE_ENV! || 'development',
    jwtSecret: process.env.JWT_SECRET_KEY ?? 'widget-dashboard-secret-key-2024',
    jwtExpiresIn: process.env.JWT_EXPIRATION ?? '1d',
    swagger: {
      enabled: process.env.SWAGGER_ENABLED === 'true',
      user: {
        username: process.env.SWAGGER_MOBILE_USER ?? 'admin',
        password: process.env.SWAGGER_MOBILE_PASSWORD ?? 'password',
      },
    },
  }) as const;
