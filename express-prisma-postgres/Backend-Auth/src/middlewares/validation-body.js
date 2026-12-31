import {z} from 'zod';

function validateBody(schema){
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        
        if(!result.success){
            return res.status(400).send({
                message: "Invalid request body.",
                errors: z.flattenError(result.error)
            });
        }
        
        req.validatedBody = result.data;
        next();
    };
}

export {validateBody}