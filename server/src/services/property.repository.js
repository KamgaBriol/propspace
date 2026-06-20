const Property = require('../models/property.model');

const findAll = (filter) =>
  Property.find(filter).populate('author', 'username name avatarUrl').sort({ createdAt: -1 });

const findByAuthor = (authorId) =>
  Property.find({ author: authorId }).sort({ createdAt: -1 });

const findById = (id) =>
  Property.findById(id).populate('author', 'username name avatarUrl');

const create = (data) => Property.create(data);

const save = (property) => property.save();

const remove = (property) => property.deleteOne();

module.exports = { findAll, findByAuthor, findById, create, save, remove };
