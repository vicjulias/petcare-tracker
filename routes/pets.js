const express = require('express');
const router = express.Router();
const Pet = require('../models/pet'); 
const { isAuthenticated } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    // If no file is provided, skip validation
    if (!file) {
      return cb(null, false);
    }
    
    const filetypes = /jpeg|jpg|png|gif/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(null, false); // Reject file silently instead of throwing error
  }
});

// add a new pet
router.post('/', isAuthenticated, upload.single('image'), async (req, res) => {
  try {
    const newPet = new Pet({
name: req.body.name,
breed: req.body.breed,
petType: req.body.petType,
age: req.body.age,
careInstructions: req.body.careInstructions,
feedingSchedule: req.body.feedingSchedule,
medicalNeeds: req.body.medicalNeeds,
image: req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl || '',
user: req.session.userId,
});
    await newPet.save();
    res.redirect('/pets');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating pet');
  }
});

// update a pet:
router.put('/:id', isAuthenticated, upload.single('image'), async (req, res) => {
 try {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.redirect('/pets');
  if (!pet.user.equals(req.session.userId)) return res.redirect('/pets');

pet.name = req.body.name;
pet.breed = req.body.breed;
pet.petType = req.body.petType;
pet.age = req.body.age;
pet.careInstructions = req.body.careInstructions;
pet.feedingSchedule = req.body.feedingSchedule;
pet.medicalNeeds = req.body.medicalNeeds;
// Update image only if a new file is uploaded, otherwise keep existing or use URL
if (req.file) {
  pet.image = `/uploads/${req.file.filename}`;
} else if (req.body.imageUrl) {
  pet.image = req.body.imageUrl;
}

await pet.save();
  res.redirect(`/pets/${pet._id}`);
} catch (err) {
  console.error(err);
  res.status(500).send('Error updating pet');
  }
});

// index:
router.get('/', isAuthenticated, async (req, res) => {
  try {
  const pets = await Pet.find({ user: req.session.userId });
    res.render('pets/index', { pets });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching pets');
  }
});

// form new pet
router.get('/new', isAuthenticated, (req, res) => {
  res.render('pets/new');
});

// edit form
router.get('/:id/edit', isAuthenticated, async (req, res) => {
  console.log("im in the edit root for pets")
  try {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return res.redirect('/pets');
  if (!pet.user.equals(req.session.userId)) return res.redirect('/pets');
    
   console.log('Found pet for editing:', pet);
  res.render('pets/edit', { pet });
} catch (err) {
   console.error(err);
  res.status(500).send('Error loading edit form');
  }
});

// pet id
router.get('/:id', isAuthenticated, async (req, res) => {
  console.log(`Viewing pet with id: ${req.params.id}`);
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.redirect('/pets');
    if (!pet.user.equals(req.session.userId)) return res.redirect('/pets');
    res.render('pets/show', { pet });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching pet');
  }
});

// DELETE remove pet
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet || !pet.user.equals(req.session.userId)) {
      return res.redirect('/pets');
    }
    await pet.deleteOne();
    res.redirect('/pets');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error deleting pet');
  }
});

module.exports = router;