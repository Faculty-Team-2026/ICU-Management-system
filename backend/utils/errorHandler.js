
class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    const errorResponse = {
        status: err.status,
        message: err.message || "An unexpected error occurred.",
        timestamp: new Date().toISOString(),
        path: req.path,
        method: req.method
    };

    // Add stack trace in development
    if (process.env.NODE_ENV === 'development') {
        errorResponse.stack = err.stack;
    }

    // Handle specific error types
    if (err.name === 'ValidationError') {
        errorResponse.status = 'fail';
        errorResponse.statusCode = 400;
        errorResponse.message = Object.values(err.errors).map(e => e.message).join(', ');
    } else if (err.code === 11000) {
        errorResponse.status = 'fail';
        errorResponse.statusCode = 400;
        errorResponse.message = `Duplicate value for ${Object.keys(err.keyValue).join(', ')}`;
    } else if (err.name === 'JsonWebTokenError') {
        errorResponse.status = 'fail';
        errorResponse.statusCode = 401;
        errorResponse.message = 'Invalid token. Please log in again.';
    } else if (err.name === 'TokenExpiredError') {
        errorResponse.status = 'fail';
        errorResponse.statusCode = 401;
        errorResponse.message = 'Your token has expired. Please log in again.';
    }

    // Log error
    console.error({
        ...errorResponse,
        stack: err.stack
    });

    res.status(errorResponse.statusCode || 500).json({
        success: false,
        ...errorResponse,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

export { ErrorHandler, errorHandler };

export default ErrorHandler;