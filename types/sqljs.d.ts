declare module "sql.js" {
  export type BindValue = string | number | Uint8Array | null;

  export interface Statement {
    bind(values?: BindValue[]): void;
    step(): boolean;
    getAsObject(): Record<string, unknown>;
    run(values?: BindValue[]): void;
    free(): void;
  }

  export interface Database {
    prepare(sql: string): Statement;
    exec(sql: string): void;
    export(): Uint8Array;
  }

  export interface SqlJsStatic {
    Database: new (data?: Uint8Array) => Database;
  }

  export interface InitSqlJsOptions {
    locateFile?: (file: string) => string;
  }

  export default function initSqlJs(
    options?: InitSqlJsOptions
  ): Promise<SqlJsStatic>;
}
