import { Joi } from "celebrate";

const artistFields = {
    Name: Joi.string(120)
}

export const createEmployeeFields = Joi.object({
    ...artistFields,
    Name: artistFields.Name.required()
});

export const updateEmployeeFields = Joi.object({
    ...artistFields,
}).min(1);