const Note = require('../models/Note');

const seedInitialNotes = async () => {
  try {
    const count = await Note.countDocuments();
    if (count > 0) {
      console.log(`[Database] Found ${count} existing notes. Skipping seed.`);
      return;
    }

    console.log('[Database] Database is empty. Seeding funny school notes...');

    const sampleNotes = [
      {
        title: '🎒 The Dog Ate My Calculus Homework',
        content: 'I told Mr. Henderson that my golden retriever ate pages 45-48. He asked for the x-ray as proof! Need to borrow Timmy’s notes before 3rd period or I am getting detention for sure. 📐🐕',
        category: 'Homework',
        colorTheme: 'Banana Yellow',
        isPinned: true,
        isArchived: false,
        tags: ['math', 'excuses', 'emergency'],
        position: { x: 50, y: 50 },
      },
      {
        title: '🍕 Mystery Meat Tuesday in Cafeteria',
        content: 'WARNING: Do NOT eat the cafeteria "Surprise Nuggets" today! Johnny ate three and started speaking fluent Latin during biology class. We are trading our snack packs behind the bleachers at recess.',
        category: 'Cafeteria',
        colorTheme: 'Recess Orange',
        isPinned: true,
        isArchived: false,
        tags: ['food-hazard', 'lunch', 'survival'],
        position: { x: 380, y: 50 },
      },
      {
        title: '⚠️ Detention Escape Plan (Top Secret)',
        content: 'Step 1: Ask Coach Bob to go to the drinking fountain at 3:45 PM.\nStep 2: Crawl under the science lab window while Principal Skinner is checking his emails.\nStep 3: Meet at the bike racks! Bring sour gummy worms! 🐛🏃‍♂️',
        category: 'Detention',
        colorTheme: 'Bubblegum Pink',
        isPinned: false,
        isArchived: false,
        tags: ['top-secret', 'freedom', 'gummies'],
        position: { x: 710, y: 50 },
      },
      {
        title: '🏀 Ultimate Recess Dodgeball Strategy',
        content: 'We need a diamond formation against the 8th graders! Sarah is the thrower, Kevin is the human shield, and I will do front flips to distract them. If Coach blows the whistle, everybody scatter!',
        category: 'Recess',
        colorTheme: 'Chalkboard Mint',
        isPinned: false,
        isArchived: false,
        tags: ['recess', 'dodgeball', 'glory'],
        position: { x: 50, y: 360 },
      },
      {
        title: '🧠 Cramming 400 Years of History in 10 Min',
        content: 'Quick review for Mrs. Krabappel\'s pop quiz:\n• 1776: Something happened with tea 🍵\n• 1969: Moon walk 🚀\n• Why did Napoleon always hide his hand? Because he forgot his lunch money! 🥖',
        category: 'Exam Prep',
        colorTheme: 'Sky Blue',
        isPinned: true,
        isArchived: false,
        tags: ['history', 'cramming', 'popquiz'],
        position: { x: 380, y: 360 },
      },
      {
        title: '🎨 Desk Doodle Masterpiece Ideas',
        content: '1. A dinosaur wearing cool sunglasses playing skateboard 🦖🛹\n2. A slice of pizza running away from a gym teacher 🍕🏃\n3. Our math teacher’s face as a potato 🥔\nNote: Use washable marker so janitor Dave doesn\'t get mad!',
        category: 'Doodles',
        colorTheme: 'Grape Soda',
        isPinned: false,
        isArchived: false,
        tags: ['art', 'doodles', 'boredom'],
        position: { x: 710, y: 360 },
      },
    ];

    await Note.insertMany(sampleNotes);
    console.log(`[Database] Successfully seeded ${sampleNotes.length} funny school notes.`);
  } catch (error) {
    console.error(`[Database] Seeding error: ${error.message}`);
  }
};

module.exports = { seedInitialNotes, seedDatabaseIfEmpty: seedInitialNotes };
