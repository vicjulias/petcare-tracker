![Pet Care Tracker Logo](public/uploads/unnamedwlb.jpg)

# 🐾 Pet Care Tracker

This is a simple app to keep track of your pets - whether you have cats, dogs, or both!

## What does it do?

- Add your pets (cats 🐱 or dogs 🐶)
- Upload photos of them (or just use a URL if you prefer)
- Keep track of their breed, age, and other important info
- Store care instructions, feeding schedules, and medical needs
- Edit or delete pet info whenever you need

## Getting Started

1. Make sure you have MongoDB running
2. Create a `.env` file with your MongoDB connection and session secret
3. Install everything:
   ```
   npm install
   ```
4. Start the server:
   ```
   node server.js
   ```
5. Open your browser and go to `http://localhost:3000`

## Tech stuff

Built with Node.js, Express, MongoDB, and EJS. Uses Multer for image uploads and bcrypt for keeping passwords safe.


That's it! Happy pet tracking!
