import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

export const PG_POOL = 'PG_POOL';

@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: (c: ConfigService) =>
        new Pool({
          host: c.get('DB_HOST'),
          port: Number(c.get('DB_PORT')),
          user: c.get('DB_USER'),
          password: c.get('DB_PASSWORD'),
          database: c.get('DB_NAME'),
        }),
    },
  ],
  exports: [PG_POOL],
})
export class DbModule {}