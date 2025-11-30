import { Joi } from "celebrate";

const artistFields = {
    Name: Joi.string().max(120)
}

const createArtistFields = Joi.object({
    ...artistFields,
    Name: artistFields.Name.required()
});

const updateArtistFields = Joi.object({
    ...artistFields,
}).min(1);

export default {
    createArtistFields,
    updateArtistFields
}