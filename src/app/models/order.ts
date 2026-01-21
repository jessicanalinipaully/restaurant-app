import { Customer } from './customer';

export interface Order {
  id?: number;
  customer: Customer;
  items: any[];
  totalAmount: number;
  date: Date;
}
