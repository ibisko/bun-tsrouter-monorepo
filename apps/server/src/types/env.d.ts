export declare global {
  namespace NodeJS {
    interface ProcessEnv {
      port: string;
      REDIS_URL: string;
      DATABASE_URL: string;

      LIMIT_RATE_MAX: string;
      LIMIT_RATE_TIME_WINDOW: string;

      ROOT_DIR: string;
      PRETTIERRC_JSONFILE: string;
    }
  }
}
