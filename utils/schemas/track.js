import { Joi } from "celebrate";

const trackFields = {
    Name: Joi.string().max(200),
    AlbumId: Joi.number().integer(),
    MediaTypeId: Joi.number().integer(),
    GenreId: Joi.number().integer(),
    Composer: Joi.string().max(220),
    Milliseconds: Joi.number().integer(),
    Bytes: Joi.number().integer(),
    UnitPrice: Joi.number().precision(2)
}

const createTrackFields = Joi.object({
    ...trackFields,
    Name: trackFields.Name.required(),
    AlbumId: trackFields.AlbumId.required(),
    MediaTypeId: trackFields.MediaTypeId.required(),
    Milliseconds: trackFields.Milliseconds.required(),
});

const updateTrackFields = Joi.object({
    ...trackFields,
}).min(1);

export default {
    createTrackFields,
    updateTrackFields,
}