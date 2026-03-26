export interface ICustomer {
  id?: number;
  name?: string;
  phone?: string;
}

export const defaultValue: Readonly<ICustomer> = {};
