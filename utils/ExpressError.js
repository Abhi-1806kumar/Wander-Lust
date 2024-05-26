class ExpressError extends Error{
    constructor(statuesCode,message){
        super();
        this.statuesCode=statuesCode;
        this.message=message;
    }
}

module.exports = ExpressError;