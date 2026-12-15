import { z } from 'zod'

export const loginSchema = z.object({
    username: z.string().min(3, {message: 'Username must be at least 3 characters long.'})
     .regex(/^[a-zA-Z0-9._]+$/, {message: "Username can only contain letters, numbers, dots, and underscores" }),

    password: z.string().min(8, {message: 'Password must be at least 8 characters long.'})
     .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
     .regex(/[0-9]/, {message: "Password must contain at least one number"})
     .regex(/[^a-zA-Z0-9]/, {message: "Password must contain at least one special character"})
});

export type LoginSchema = z.infer<typeof loginSchema>