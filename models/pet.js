const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: { type: String, required: true },           
  breed: { type: String, required: true },
  petType: { type: String, enum: ['cat', 'dog'], required: true },
  age: { type: Number },
  careInstructions: { type: String },               
  feedingSchedule: { type: String },                
  medicalNeeds: { type: String },                   
  image: { type: String },                          
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 
}, { timestamps: true });

module.exports = mongoose.model('Pet', petSchema);