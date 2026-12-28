function validateSchema(schema){
    return function(req, res, next) {
        const result = schema.safeParse(req.body);
        
        if(!result.success){
            return res.status(400).json({
                message: "Validation Failed",
                error: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            })
        }
        
        req.body = result.data;
        
        return next();
    }
}

export {validateSchema};