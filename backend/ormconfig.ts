import { DataSource, DataSourceOptions } from 'typeorm';
import 'dotenv/config';
import { join } from 'path';

const orm = {
  local: {
    url: process.env.DATABASE_URL || '',
  },
  development: {
    url: process.env.DATABASE_URL || '',
  },
  testing: {
    url: process.env.DATABASE_URL || '',
  },
  staging: {
    url: process.env.DATABASE_URL || '',
  },
  production: {
    url: process.env.DATABASE_URL || '',
  },
} as { [s: string]: Partial<DataSourceOptions> };

const config = {
  ...orm[process.env.NODE_ENV!],
  type: 'postgres',
  entities: ['src/**/*.entity.ts'],
  migrations: [join(__dirname, 'src/database/migrations/**/*{.ts,.js}')],
  synchronize: false,
  ...(process.env.NODE_ENV === 'local'
    ? {
        ssl: false,
      }
    : {
        ssl: true,
        extra: {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        },
      }),
  logging: true,
} as DataSourceOptions;

// console.log('config', config);

export const dataSource = new DataSource(config);
