export interface IPayment {
    id: number;
    description: string;
    amount: number;
    date: string;
}

import initialData from './data.json';
let payments: IPayment[] = [...initialData];

export const readPayments = async (): Promise<IPayment[]> => {
    return payments;
}

export const addPayments = async (payload: IPayment): Promise<IPayment> => {
    payments.push(payload);
    return payload;
}

export const updatePayments = async (id: number, payload: Partial<IPayment>): Promise<IPayment | null> => {
    const index = payments.findIndex(p => p.id === id);
    if (index === -1) return null;
    const updatedPayment = { ...payments[index], ...payload };
    payments[index] = updatedPayment;
    return updatedPayment;
}

export const deletePayments = async (id: number): Promise<boolean> => {
    const index = payments.findIndex(p => p.id === id);
    if (index === -1) return false;
    payments.splice(index, 1);
    return true;
}
