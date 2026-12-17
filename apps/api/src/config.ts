export function readDependencyUrls(env: NodeJS.ProcessEnv) {
  if (!env.DATABASE_URL || !env.REDIS_URL) {
    throw new Error('DATABASE_URL and REDIS_URL must be set');
  }
  return {database: env.DATABASE_URL, redis: env.REDIS_URL};
}
