import Joi from "joi";

export const commentSchema = Joi.object({
  text: Joi.string().min(1).max(1000).required(),
  issueId: Joi.string().required(),
  attachmentUrl: Joi.string().uri().allow(null, ''),
  fileType: Joi.string().allow(null, '')
});