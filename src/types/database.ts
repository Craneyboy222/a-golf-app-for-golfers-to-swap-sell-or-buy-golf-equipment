export interface QueryResult<T> {
  rows: T[];
  rowCount: number;
}

export interface QueryConfig {
  text: string;
  params?: any[];
}