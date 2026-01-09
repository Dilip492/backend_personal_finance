

const ErrorHandler = (err, req, res, next) => {


    err.statusCode = err.statusCode || 500;

    err.status = err.status || 'error'

    if (process.env.NODE_ENV === 'development') {
        res.status(err.statusCode).json({
            status: err.status,
            error: err,
            message: err.message,
            
        });
    } else if (process.env.NODE_ENV === 'production') {
        // Production-safe error response
        if (err.isOperational) {
            res.status(err.statusCode).json({
                status: err.status,
                message: err.message
            });
        } else {
            // Unknown or programming errors
            res.status(500).json({
                status: 'error',
                message: 'Something went very wrong!'
            });
        }
    }


}



export default  ErrorHandler;