
import mongoose  from 'mongoose';

import validator from 'validator'

const cardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cardType: {
    type: String,
    enum: ['debit', 'credit'],
    required: true
  },
  cardNumber: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return validator.isCreditCard(v);
      },
      message: props => `${props.value} is not a valid credit card number!`
    }
  },
  expiryDate: {
    type: Date,
    required: true
  },
  cardholderName: {
    type: String,
    required: true,
    trim: true
  },
  cvv: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 4
  },
  nickname: {
    type: String,
    trim: true
  },
  isDefault: {
    type: Boolean,
    default: false
  },
  bankName: {
    type: String,
    trim: true
  },
  billingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  }
}, {
  timestamps: true
});

// Store only last 4 digits for security
cardSchema.pre('save', function(next) {
  if (this.isModified('cardNumber')) {
    this.cardNumber = `**** **** **** ${this.cardNumber.slice(-4)}`;
  }
  next();
});

export default mongoose.model('Card', cardSchema);