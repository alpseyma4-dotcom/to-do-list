export interface PlannerItem {
  id: string;
  date: string; // YYYY-MM-DD
  time?: string;
  title: string;
  completed: boolean;
  createdAt: number;
}
