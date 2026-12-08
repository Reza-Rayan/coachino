import { z } from 'zod';

const IRAN_MOBILE_REGEX = /^09\d{9}$/;

export const addCoachClientSchema = z.object({
    phone: z
        .string()
        .trim()
        .regex(IRAN_MOBILE_REGEX, 'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.'),
    fullName: z
        .string()
        .trim()
        .max(80, 'نام و نام خانوادگی نمی‌تواند بیشتر از ۸۰ کاراکتر باشد.')
        .optional()
        .or(z.literal('')),
    durationDays: z
        .number({ message: 'مدت دوره باید عدد باشد.' })
        .min(1, 'حداقل مدت دوره ۱ روز است.')
        .max(365, 'حداکثر مدت دوره ۳۶۵ روز است.'),
    coachNote: z
        .string()
        .trim()
        .max(500, 'یادداشت مربی نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.')
        .optional()
        .or(z.literal('')),
});

export type AddCoachClientFormValues = z.infer<typeof addCoachClientSchema>;

export const extendCoachClientSchema = z.object({
    additionalDays: z
        .number({ message: 'تعداد روز باید عدد باشد.' })
        .min(1, 'حداقل ۱ روز باید اضافه شود.')
        .max(365, 'حداکثر ۳۶۵ روز مجاز است.'),
    coachNote: z
        .string()
        .trim()
        .max(500, 'یادداشت مربی نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.')
        .optional()
        .or(z.literal('')),
});

export type ExtendCoachClientFormValues = z.infer<
    typeof extendCoachClientSchema
>;