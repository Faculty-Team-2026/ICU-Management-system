import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import helmet from 'helmet';
import xss from 'xss-clean';

// Rate limiting configuration
export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes'
});

// Security middleware configuration
export const securityMiddleware = [
    // Set security HTTP headers
    helmet(),
    
    // Data sanitization against NoSQL query injection
    mongoSanitize(),
    
    // Data sanitization against XSS
    xss(),
    
    // Rate limiting
    limiter
];

// CORS Configuration
export const corsOptions = {
    origin: (origin, callback) => {
        const allowedOrigins = process.env.ALLOWED_ORIGINS ? 
            process.env.ALLOWED_ORIGINS.split(',') : 
            [process.env.FRONTEND_URL];
            
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    credentials: true,
    optionsSuccessStatus: 200
};

// File Upload Configuration
export const fileUploadConfig = {
    useTempFiles: true,
    tempFileDir: './temp/',
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB max file size
    },
    abortOnLimit: true,
    safeFileNames: true,
    preserveExtension: true
};
