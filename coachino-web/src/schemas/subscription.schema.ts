import { z } from 'zod';

export const requestSubscriptionSchema = z.object({
    planId: z.string().min(1, 'انتخاب پلن الزامی است.'),
    receiptUrl: z
        .string()
        .trim()
        .optional()
        .or(z.literal('')),
    trackingCode: z
        .string()
        .trim()
        .max(60, 'کد پیگیری نمی‌تواند بیشتر از ۶۰ کاراکتر باشد.')
        .optional()
        .or(z.literal('')),
});

export type RequestSubscriptionFormValues = z.infer<
    typeof requestSubscriptionSchema
>;