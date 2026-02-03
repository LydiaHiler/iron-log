# Iron Log - Workout Tracker

A sleek, modern workout tracking app to log your exercises and track your progress over time.

## Features

- 📝 Log workouts with date, exercise, weight, reps, and sets
- 💪 112 exercises organized by 12 muscle groups
- 🔍 Filter exercises by muscle group and search by name
- 📊 Progress charts showing weight and volume over time
- 📱 Mobile-friendly responsive design
- 💾 Data persists in your browser's local storage

## Quick Deploy to Vercel (Easiest)

### Option 1: Deploy via Vercel Website (No coding required)

1. **Create a GitHub account** (if you don't have one): https://github.com/signup

2. **Create a new repository**:
   - Go to https://github.com/new
   - Name it `iron-log` or `workout-tracker`
   - Keep it public
   - Click "Create repository"

3. **Upload these files**:
   - On your new repo page, click "uploading an existing file"
   - Drag and drop ALL the files from this folder
   - Click "Commit changes"

4. **Deploy on Vercel**:
   - Go to https://vercel.com and sign up with your GitHub account
   - Click "Add New Project"
   - Import your `iron-log` repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"
   - Wait ~1 minute and you'll get a live URL!

### Option 2: Deploy via Command Line

If you have Node.js installed:

```bash
# Install dependencies
npm install

# Test locally
npm run dev

# Install Vercel CLI and deploy
npm install -g vercel
vercel
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
workout-tracker/
├── index.html          # Entry HTML file
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── public/
│   └── favicon.svg     # App icon
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Main application component
```

## Customization

### Adding New Exercises

Edit the `EXERCISES` array in `src/App.jsx`:

```javascript
{ name: "Your Exercise Name", muscle: "Muscle Group" }
```

### Changing Colors

Edit the `MUSCLE_COLORS` object in `src/App.jsx` to customize the color for each muscle group.

## Data Storage

Your workout data is stored in your browser's localStorage. This means:
- ✅ Data persists between sessions
- ✅ No account needed
- ⚠️ Data is device-specific (won't sync between devices)
- ⚠️ Clearing browser data will erase your logs

## Future Enhancements

Ideas for expanding the app:
- User accounts with cloud sync
- Workout templates/routines
- Personal records tracking
- Body weight tracking
- Export data to CSV
- Rest timer between sets

---

Built with React, Vite, and Recharts.
