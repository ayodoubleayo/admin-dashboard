export interface User {
  id: string;
  name: string;
}
export interface Transaction {
  id: string;
  date: string;
  amount: number;
  method: string;
  status: string;
  user: User;
}
