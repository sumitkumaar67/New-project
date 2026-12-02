
export class apiError extends Error{
    constructor(statusCode, message){
        super(message);
        this.name = "Api Error";
        this.statusCode = statusCode;
    }
}