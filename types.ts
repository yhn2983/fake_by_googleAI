
export interface Member {
  id: string;
  username: string;
  email: string;
  phone: string;
  join_date: string;
  bio: string;
}

export interface GenerationParams {
  count: number;
  theme?: string;
}

export enum GenerationStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error'
}
