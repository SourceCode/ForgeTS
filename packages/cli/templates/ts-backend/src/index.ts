import cors from 'cors';
import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { z } from 'zod';

// Load environment variables
dotenv.config();

console.info('Starting <%= project.name %>...');

const EnvSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.string().default('3000'),
    CORS_ORIGIN: z.string().default('*'),
});

const env = EnvSchema.parse(process.env);
const app = express();

/**
 * NIST 800-53 SC-13: Cryptographic Protection (TLS)
 * NIST 800-53 SC-7: Boundary Protection (Headers)
 * helmet() sets secure HTTP headers:
 * - Content-Security-Policy
 * - X-Frame-Options
 * - Strict-Transport-Security (HSTS)
 * - X-Content-Type-Options
 * - Referrer-Policy
 */
app.use(helmet());

/**
 * NIST 800-53 AC-3: Access Enforcement
 * CORS configuration to restrict cross-origin access
 */
app.use(cors({
    origin: env.CORS_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

/**
 * NIST 800-53 SC-5: Denial of Service Protection
 * Rate limiting to prevent abuse
 */
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window`
    standardHeaders: 'draft-7',
    legacyHeaders: false,
});
app.use(limiter);

app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', env: env.NODE_ENV });
});

// Example API endpoint
app.get('/', (_req: Request, res: Response) => {
    res.send('Secure <%= project.name %> Backend Running');
});

export const sum = (a: number, b: number): number => {
    return a + b;
};

if (require.main === module) {
    app.listen(env.PORT, () => {
        console.info(`Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
    });
}
