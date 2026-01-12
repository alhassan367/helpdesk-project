import Joi from "joi";

export const registerSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email({maxDomainSegments: 2, tlds: {allow: ["com", "net"]}}).required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('user', 'admin','handler').default('user')
});

export const loginSchema = Joi.object({
    email: Joi.string().email({maxDomainSegments: 2, tlds: {allow: ["com", "net"]}}).required(),
    password: Joi.string().min(6).required(),
});
