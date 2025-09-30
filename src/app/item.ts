export interface Task {
  id: number;
  description: string;
  desc?: string;
  completed: boolean;
  editing?: boolean;
}
