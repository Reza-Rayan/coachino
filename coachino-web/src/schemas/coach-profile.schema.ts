import {z} from 'zod';

export const coachIdentitySchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(2, 'نام و نام خانوادگی باید حداقل ۲ کاراکتر باشد.')
        .max(80, 'نام و نام خانوادگی نمی‌تواند بیشتر از ۸۰ کاراکتر باشد.'),
    avatarUrl: z.string().optional(),
});

export type CoachIdentityFormValues = z.infer<typeof coachIdentitySchema>;

export const coachProfileDetailsSchema = z.object({
    slug: z
        .string()
        .trim()
        .min(3, 'شناسه یکتا باید حداقل ۳ کاراکتر باشد.')
        .max(50, 'شناسه یکتا نمی‌تواند بیشتر از ۵۰ کاراکتر باشد.')
        .regex(
            /^[a-z0-9-]+$/,
            'فقط حروف انگلیسی کوچک، اعداد و خط تیره (-) مجاز است.',
        ),
    bio: z
        .string()
        .max(1000, 'بیوگرافی نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.')
        .optional(),
    brandLogoUrl: z.string().optional(),
    cardNumber: z
        .string()
        .trim()
        .refine(
            (val) => {
                if (!val) return true;
                const digits = val.replace(/\D/g, '');
                return digits.length === 16;
            },
            {message: 'شماره کارت بانکی باید دقیقاً ۱۶ رقم باشد.'},
        )
        .optional(),
    cardOwnerName: z
        .string()
        .trim()
        .max(80, 'نام صاحب حساب نمی‌تواند بیشتر از ۸۰ کاراکتر باشد.')
        .optional(),
});

export type CoachProfileDetailsFormValues = z.infer<
    typeof coachProfileDetailsSchema
>;

export const coachPricingPlanSchema = z
    .object({
        id: z.string().optional(),
        title: z
            .string()
            .trim()
            .min(2, 'عنوان دوره باید حداقل ۲ کاراکتر باشد.')
            .max(80, 'عنوان دوره نمی‌تواند بیشتر از ۸۰ کاراکتر باشد.'),
        durationDays: z
            .number({message: 'مدت دوره باید عدد باشد.'})
            .min(7, 'حداقل مدت دوره ۷ روز است.')
            .max(365, 'حداکثر مدت دوره ۳۶۵ روز است.'),
        priceToman: z
            .number({message: 'مبلغ باید عدد باشد.'})
            .min(0, 'مبلغ نمی‌تواند منفی باشد.'),
        includesWorkout: z.boolean(),
        includesDiet: z.boolean(),
    })
    .refine((data) => data.includesWorkout || data.includesDiet, {
        message: 'حداقل یکی از گزینه‌های برنامه تمرینی یا تغذیه باید انتخاب شود.',
        path: ['includesWorkout'],
    });

export type CoachPricingPlanFormValues = z.infer<
    typeof coachPricingPlanSchema
>;
