//this is class for err that i can predicate
class apiError extends Error
{
    constructor(message,statusCode)
    {
        super(message);
        this.statusCode =statusCode;
        this.status = `${message}`.startsWith(4)?'fail':"error";
        this.isOperational = true;
    }
}

module.exports = apiError;