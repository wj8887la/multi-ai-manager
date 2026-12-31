import { Injectable, OnModuleDestroy, OnModuleInit, ServiceUnavailableException } from '@nestjs/common';

type QueryResult = { rows: Record<string, unknown>[]; rowCount: number | null };
type PoolLike = {
  query(text: string, values?: unknown[]): Promise<QueryResult>;
  end(): Promise<void>;
};
declare const require: (name: string) => { Pool: new (options: Record<string, unknown>) => PoolLike };

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly pool: PoolLike;
  private connected = false;

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('DATABASE_URL is required');
    const { Pool } = require('pg');
    this.pool = new Pool({
      connectionString,
      max: Number(process.env.DATABASE_POOL_MAX ?? 10),
      connectionTimeoutMillis: 5000,
      idleTimeoutMillis: 30000,
      ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true } : undefined,
    });
  }

  async onModuleInit(): Promise<void> {
    await this.ping();
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }

  async ping(): Promise<{ status: 'ok'; latencyMs: number }> {
    const started = Date.now();
    try {
      await this.pool.query('SELECT 1');
      this.connected = true;
      return { status: 'ok', latencyMs: Date.now() - started };
    } catch {
      this.connected = false;
      throw new ServiceUnavailableException('Database is unavailable');
    }
  }

  isConnected(): boolean {
    return this.connected;
  }

  async query<T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    values: unknown[] = [],
  ): Promise<{ rows: T[]; rowCount: number }> {
    try {
      const result = await this.pool.query(sql, values);
      return { rows: result.rows as T[], rowCount: result.rowCount ?? 0 };
    } catch {
      throw new ServiceUnavailableException('Database query failed');
    }
  }
}