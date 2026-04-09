const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Workout = require('./models/Workout');

async function migrateData() {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB Atlas');

    // Load mock data
    const mockDataPath = path.join(__dirname, 'db', 'mock-data.json');
    if (!fs.existsSync(mockDataPath)) {
      console.log('No mock data found to migrate');
      return;
    }

    const mockData = JSON.parse(fs.readFileSync(mockDataPath, 'utf8'));

    // Migrate users
    if (mockData.users && mockData.users.length > 0) {
      console.log(`Migrating ${mockData.users.length} users...`);
      for (const user of mockData.users) {
        try {
          const existingUser = await User.findOne({ mobile: user.mobile });
          if (!existingUser) {
            await User.create({
              mobile: user.mobile,
              password: user.password,
              createdAt: new Date(user.createdAt)
            });
            console.log(`✓ Migrated user: ${user.mobile}`);
          } else {
            console.log(`⚠ User ${user.mobile} already exists, skipping`);
          }
        } catch (error) {
          console.log(`✗ Failed to migrate user ${user.mobile}:`, error.message);
        }
      }
    }

    // Migrate workouts
    if (mockData.workouts && mockData.workouts.length > 0) {
      console.log(`Migrating ${mockData.workouts.length} workouts...`);
      for (const workout of mockData.workouts) {
        try {
          const existingWorkout = await Workout.findOne({
            name: workout.name,
            userId: workout.userId,
            createdAt: new Date(workout.createdAt)
          });
          if (!existingWorkout) {
            await Workout.create({
              userId: workout.userId,
              name: workout.name,
              duration: workout.duration,
              intensity: workout.intensity,
              goal: workout.goal,
              createdAt: new Date(workout.createdAt)
            });
            console.log(`✓ Migrated workout: ${workout.name}`);
          } else {
            console.log(`⚠ Workout ${workout.name} already exists, skipping`);
          }
        } catch (error) {
          console.log(`✗ Failed to migrate workout ${workout.name}:`, error.message);
        }
      }
    }

    console.log('Migration completed successfully!');
    console.log('You can now update your .env to use MongoDB Atlas permanently.');

  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await mongoose.disconnect();
  }
}

// Run migration if called directly
if (require.main === module) {
  migrateData();
}

module.exports = migrateData;
