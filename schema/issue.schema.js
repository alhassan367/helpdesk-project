import Joi from "joi";

export const issueSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().min(10).required(),
  category: Joi.string().required(),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
  status: Joi.string().valid('open', 'in progress', 'resolved', 'closed').default('open'),
  handlerId: Joi.string().allow(null, '')
});

export const updateIssueSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  description: Joi.string().min(10),
  category: Joi.string(),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
  status: Joi.string().valid('open', 'in progress', 'resolved', 'closed'),
  handlerId: Joi.string().allow(null, '')
});