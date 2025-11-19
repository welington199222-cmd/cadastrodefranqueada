import { z } from 'zod';

export const paymentSchema = z.object({
  cardName: z.string().min(2, { message: 'O nome é obrigatório.' }),
  email: z.string().email({ message: 'E-mail inválido.' }),
  phone: z.string().min(10, { message: 'O número de telefone é obrigatório.' }),
});

export type PaymentFormData = z.infer<typeof paymentSchema>;
