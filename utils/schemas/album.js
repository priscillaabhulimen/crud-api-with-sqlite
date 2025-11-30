import { Joi } from "celebrate";

const albumFields = {
    Title: Joi.string().max(20),
    ArtistId: Joi.number().integer(),
    ReleaseYear: Joi.number().integer(),
}

const createAlbumFields = Joi.object({
    ...albumFields,
    Title: albumFields.Title.required(),
    ArtistId: albumFields.ArtistId.required(),
});

const updateAlbumFields = Joi.object({
    ...albumFields,
    // ArtistId: Joi.any().forbidden(),
}).min(1);

export default {
    createAlbumFields,
    updateAlbumFields
}