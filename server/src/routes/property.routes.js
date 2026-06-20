const express = require('express');
const { body } = require('express-validator');
const {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/property.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

const propertyBodyValidators = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('type').isIn(['Apartment', 'House', 'Studio']).withMessage('Invalid property type'),
];

router.get('/', getAllProperties);
router.get('/mine', protect, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, propertyBodyValidators, validate, createProperty);
router.put('/:id', protect, propertyBodyValidators, validate, updateProperty);
router.delete('/:id', protect, deleteProperty);

module.exports = router;
