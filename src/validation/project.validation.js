const joi = require("joi");

const postValidation = async (req, res, next) => {
    const projectSchema = joi.object(
        {
            name: joi.string().trim().required(),
            description: joi.string().trim().required(),
            image: joi.string().trim().required(),
            technologies: joi.array()
                        .items(joi.string().trim())
                        .min(1).required(),
            githubUrl: joi.string().uri().required(),
            liveUrl: joi.string().uri().required(),
            featured: joi.boolean().default(false),

        }
    );

    const {error, value} = projectSchema.validate(req.body, {
        abortEarly: false
    });

    if(error) {
        res.status(400).json({
            error: error.details.map[detail => detail.message]
        })
    }

    req.body = value;

    next();
}

const updateValidation = (req, res, next) => {
    const projectSchema = joi.object(
        {
            name: joi.string().trim(),
            description: joi.string().trim(),
            image: joi.string().trim(),
            technologies: joi.array()
                        .items(joi.string().trim())
                        .min(1),
            githubUrl: joi.string().uri(),
            liveUrl: joi.string().uri(),
            featured: joi.boolean().default(false),

        }
    );

    const {error, value} = projectSchema.validate(req.body, {
        aboutEarly: false
    });

    if(error){
        return res.status(400).json({
            error: error.details.map[detail => detail.message]
        })
    };

    req.body = value;

    next();
     
}

module.exports = {
    postValidation,
    updateValidation,
}