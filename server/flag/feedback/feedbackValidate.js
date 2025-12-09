import joi from '@hapi/joi';

const feedbackRegisterValidate = (data)=>{
    let schema = joi.object({
        rating: joi.number().integer().min(1).max(5).required(),
        comment: joi.string().allow(null,'').max(2000).optional(),
    })
    return schema.validate(data)
}


export {feedbackRegisterValidate};