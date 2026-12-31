import {z} from 'zod';

const registerSchema = z.strictObject({
    name: z.string().trim().min(3).max(100).optional(),
    email: z.string().trim().pipe(z.email()),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .max(15, 'Password must be at least 8 characters'),
})

const loginSchema  = z.strictObject({
    email: z.string().trim().pipe(z.email()),
    password: z.string()
        .min(1, 'Password is required')
        .max(128, 'Password must not exceed 128 characters')
})

export {registerSchema, loginSchema}