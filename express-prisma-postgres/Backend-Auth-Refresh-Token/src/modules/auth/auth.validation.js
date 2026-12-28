import {z} from 'zod';

const registerSchema = z.strictObject({
    name: z.string().trim()
        .min(3, "Minimum 3 characters required")
        .max(100, "Maximum 100 characters allowed")
        .optional(),
    email: z.string().trim()
        .pipe(z.email("Invalid email")),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .max(15, 'Password must be at least 8 characters'),
})

const loginSchema = z.strictObject({
    email: z.string().trim().pipe(z.email('Invalid email')),
    password: z.string()
        .min(1, 'Password is required')
        .max(128, 'Password must not exceed 128 characters')
})

export {registerSchema, loginSchema}