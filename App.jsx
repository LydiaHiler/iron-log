import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const EXERCISES = [
  { name: "Ab Coaster", muscle: "Abs" },
  { name: "Ab Crunch", muscle: "Abs" },
  { name: "Ab Side Raises", muscle: "Abs" },
  { name: "Around the World", muscle: "Abs" },
  { name: "Assisted Pullup", muscle: "Back" },
  { name: "Back Raise (platform)", muscle: "Glutes" },
  { name: "Banded Side Step", muscle: "Glutes" },
  { name: "Barbell Back Squat (low)", muscle: "Hamstring" },
  { name: "Barbell Back Squat (normal)", muscle: "Quads" },
  { name: "Barbell Bench Press (flat, medium grip)", muscle: "Chest" },
  { name: "Barbell Bench Press (incline narrow grip)", muscle: "Shoulders" },
  { name: "Barbell Bench Press (wide grip)", muscle: "Chest" },
  { name: "Barbell Curl (narrow)", muscle: "Biceps" },
  { name: "Barbell Curl (normal)", muscle: "Biceps" },
  { name: "Barbell Deadlift", muscle: "Glutes" },
  { name: "Barbell Front Raise", muscle: "Shoulders" },
  { name: "Barbell Front Squat", muscle: "Quads" },
  { name: "Barbell Good Morning (seated)", muscle: "Back" },
  { name: "Barbell Good Morning (standing)", muscle: "Hamstring" },
  { name: "Barbell Hip Thrust (from bench)", muscle: "Glutes" },
  { name: "Barbell Inverted Skull Crusher", muscle: "Triceps" },
  { name: "Barbell Jefferson Curl", muscle: "Back" },
  { name: "Barbell Overhead Triceps Extension (seated)", muscle: "Triceps" },
  { name: "Barbell Row to Chest", muscle: "Back" },
  { name: "Barbell Shoulder Press (seated upright)", muscle: "Shoulders" },
  { name: "Barbell Shoulder Press (standing)", muscle: "Shoulders" },
  { name: "Barbell Upright Row", muscle: "Shoulders" },
  { name: "Cable Chest Fly", muscle: "Chest" },
  { name: "Cable Bicep Curl (straight bar)", muscle: "Biceps" },
  { name: "Cable Glute Kickback (cable bar)", muscle: "Glutes" },
  { name: "Cable Glute Kickback (cable loop)", muscle: "Glutes" },
  { name: "Cable Hip Abduction", muscle: "Hips" },
  { name: "Cable Hip Adduction", muscle: "Inner Thigh" },
  { name: "Cable Lat Pulldown (narrow grip)", muscle: "Back" },
  { name: "Cable Lat Pulldown (wide grip)", muscle: "Back" },
  { name: "Cable Leg Extension", muscle: "Quads" },
  { name: "Cable Leg Press (calves only)", muscle: "Calves" },
  { name: "Cable Leg Press (quads only)", muscle: "Quads" },
  { name: "Cable Lying Leg Curl", muscle: "Hamstring" },
  { name: "Cable Pulldown (straight bar)", muscle: "Back" },
  { name: "Cable Pullthrough", muscle: "Glutes" },
  { name: "Cable Rear Delt Fly", muscle: "Back" },
  { name: "Cable Rope Crunch", muscle: "Abs" },
  { name: "Cable Rope Tricep Pushdown", muscle: "Triceps" },
  { name: "Cable Row (seated)", muscle: "Back" },
  { name: "Cable Seated Leg Curl", muscle: "Hamstring" },
  { name: "Cable Single Arm Pull Down", muscle: "Back" },
  { name: "Cable Single Arm Rear Delt Raises", muscle: "Shoulders" },
  { name: "Cable Tricep SA Overhand Grip", muscle: "Triceps" },
  { name: "Cable Tricep SA Underhand Grip", muscle: "Triceps" },
  { name: "Cable Twist", muscle: "Abs" },
  { name: "Cable Upright Row", muscle: "Shoulders" },
  { name: "Calf raises", muscle: "Calves" },
  { name: "Dumbbell Arnold Press", muscle: "Shoulders" },
  { name: "Dumbbell Bent Lat Raises", muscle: "Shoulders" },
  { name: "Dumbbell Bicep Curl (incline)", muscle: "Biceps" },
  { name: "Dumbbell Bicep Curl (seated)", muscle: "Biceps" },
  { name: "Dumbbell Bicep Curl (standing,flared)", muscle: "Biceps" },
  { name: "Dumbbell Bicep Curl (standing,standard)", muscle: "Biceps" },
  { name: "Dumbbell Bulgarian Split Squat", muscle: "Quads" },
  { name: "Dumbbell Chest Supported Spider Curl", muscle: "Biceps" },
  { name: "Dumbbell Fly (bench incline)", muscle: "Chest" },
  { name: "Dumbbell Fly (bench on back)", muscle: "Chest" },
  { name: "Dumbbell Front Delt Raise", muscle: "Shoulders" },
  { name: "Dumbbell Front Delt Raise (single db)", muscle: "Shoulders" },
  { name: "Dumbbell Goblet Squat", muscle: "Quads" },
  { name: "Dumbbell Hammer Curl", muscle: "Biceps" },
  { name: "Dumbbell Hammer Curl (incline)", muscle: "Biceps" },
  { name: "Dumbbell Lateral Raise (standing)", muscle: "Shoulders" },
  { name: "Dumbbell Lateral to Front Raise", muscle: "Shoulders" },
  { name: "Dumbbell Reverse Lunge", muscle: "Glutes" },
  { name: "Dumbbell Romanian Deadlift", muscle: "Glutes" },
  { name: "Dumbbell Round the World", muscle: "Back" },
  { name: "Dumbbell Row (2 arm)", muscle: "Back" },
  { name: "Dumbbell Row (SA supported)", muscle: "Back" },
  { name: "Dumbbell Shoulder Press (incline)", muscle: "Shoulders" },
  { name: "Dumbbell Shoulder Press (upright seated)", muscle: "Shoulders" },
  { name: "Dumbbell Shrug", muscle: "Shoulders" },
  { name: "Dumbbell Single Leg Romanian Deadlift", muscle: "Glutes" },
  { name: "Dumbbell Skull Crusher (double - bench on back)", muscle: "Triceps" },
  { name: "Dumbbell Skull Crusher (single - bench on back)", muscle: "Triceps" },
  { name: "Dumbbell Split Squat", muscle: "Quads" },
  { name: "Dumbbell Squat (for glutes)", muscle: "Glutes" },
  { name: "Dumbbell Squat (for quads)", muscle: "Quads" },
  { name: "Dumbbell Tricep Extension (seated)", muscle: "Triceps" },
  { name: "Dumbbell Tricep Extension (standing)", muscle: "Triceps" },
  { name: "Dumbbell Tricep Kickback", muscle: "Triceps" },
  { name: "Dumbbell Underhand Frontal Raises", muscle: "Shoulders" },
  { name: "Dumbbell Upright Rows", muscle: "Shoulders" },
  { name: "Freemotion Cable Y-Raises", muscle: "Shoulders" },
  { name: "Hack Bulgarian Split Squat", muscle: "Quads" },
  { name: "Hack Squat", muscle: "Glutes" },
  { name: "Hammer Calf Raises", muscle: "Calves" },
  { name: "Hammer Chest Press", muscle: "Chest" },
  { name: "Hammer Chest Press (decline)", muscle: "Chest" },
  { name: "Hammer Front Pulldown", muscle: "Back" },
  { name: "Hammer Hoist", muscle: "Back" },
  { name: "Hammer Isolateral Bench Press", muscle: "Chest" },
  { name: "Hammer Leg Curl", muscle: "Hamstring" },
  { name: "Hammer Leg Extension", muscle: "Quads" },
  { name: "Hammer Linear Leg Press (quads)", muscle: "Quads" },
  { name: "Hammer Row", muscle: "Back" },
  { name: "Hammer Seated Dip", muscle: "Triceps" },
  { name: "Hammer Shoulder Press", muscle: "Shoulders" },
  { name: "Hanging Straight Leg Raise", muscle: "Abs" },
  { name: "Heel Touches", muscle: "Abs" },
  { name: "Kettlebell Side Bend", muscle: "Abs" },
  { name: "Nordic Hamstring", muscle: "Hamstring" },
  { name: "Overhead Marches", muscle: "Abs" },
  { name: "Plank", muscle: "Abs" },
  { name: "Plate Squat", muscle: "Quads" },
  { name: "Poliquin Step Ups", muscle: "Quads" },
  { name: "Pullup (normal grip)", muscle: "Back" },
  { name: "Pushup (narrow)", muscle: "Triceps" },
  { name: "Russian Twist", muscle: "Abs" },
  { name: "V-squat", muscle: "Quads" },
  { name: "V-squat (reverse)", muscle: "Glutes" },
  { name: "Wall Sit", muscle: "Quads" }
];

const MUSCLE_GROUPS = [...new Set(EXERCISES.map(e => e.muscle))].sort();

const MUSCLE_COLORS = {
  "Abs": "#F97316",
  "Back": "#3B82F6",
  "Biceps": "#8B5CF6",
  "Calves": "#EC4899",
  "Chest": "#EF4444",
  "Glutes": "#F59E0B",
  "Hamstring": "#10B981",
  "Hips": "#6366F1",
  "Inner Thigh": "#14B8A6",
  "Quads": "#22C55E",
  "Shoulders": "#0EA5E9",
  "Triceps": "#A855F7"
};

// Storage helper functions using localStorage
const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Error reading from localStorage:', e);
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Error writing to localStorage:', e);
      return false;
    }
  }
};

export default function App() {
  const [logs, setLogs] = useState([]);
  const [view, setView] = useState('log');
  const [selectedMuscle, setSelectedMuscle] = useState('All');
  const [selectedExercise, setSelectedExercise] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    exercise: '',
    weight: '',
    reps: '',
    sets: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const savedLogs = storage.get('workout-logs');
    if (savedLogs) {
      setLogs(savedLogs);
    }
    setIsLoading(false);
  };

  const saveData = (newLogs) => {
    storage.set('workout-logs', newLogs);
  };

  const handleSubmit = () => {
    if (!formData.exercise || !formData.weight || !formData.reps || !formData.sets) return;
    
    const exercise = EXERCISES.find(e => e.name === formData.exercise);
    const newLog = {
      id: Date.now(),
      date: formData.date,
      exercise: formData.exercise,
      muscle: exercise?.muscle || 'Unknown',
      weight: parseFloat(formData.weight),
      reps: parseInt(formData.reps),
      sets: parseInt(formData.sets)
    };
    
    const newLogs = [...logs, newLog];
    setLogs(newLogs);
    saveData(newLogs);
    
    setFormData({
      ...formData,
      weight: '',
      reps: '',
      sets: ''
    });
  };

  const deleteLog = (id) => {
    const newLogs = logs.filter(l => l.id !== id);
    setLogs(newLogs);
    saveData(newLogs);
  };

  const filteredExercises = EXERCISES.filter(e => {
    const matchesMuscle = selectedMuscle === 'All' || e.muscle === selectedMuscle;
    const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMuscle && matchesSearch;
  });

  const getProgressData = (exerciseName) => {
    return logs
      .filter(l => l.exercise === exerciseName)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map(l => ({
        date: new Date(l.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        weight: l.weight,
        volume: l.weight * l.reps * l.sets
      }));
  };

  const getRecentLogs = () => {
    return [...logs]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 20);
  };

  const getExercisesWithLogs = () => {
    const exerciseNames = [...new Set(logs.map(l => l.exercise))];
    return exerciseNames.map(name => {
      const exerciseLogs = logs.filter(l => l.exercise === name);
      const latest = exerciseLogs.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
      const exercise = EXERCISES.find(e => e.name === name);
      return {
        name,
        muscle: exercise?.muscle || 'Unknown',
        latestWeight: latest.weight,
        latestDate: latest.date,
        totalSessions: exerciseLogs.length
      };
    });
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #0f0f0f 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif"
      }}>
        <div style={{ color: '#fff', fontSize: '18px' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #0f0f0f 100%)',
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
      color: '#fff',
      padding: '20px'
    }}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        input, select {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 14px 16px;
          color: #fff;
          font-size: 15px;
          width: 100%;
          box-sizing: border-box;
          transition: all 0.2s ease;
          outline: none;
        }
        input:focus, select:focus {
          border-color: rgba(59, 130, 246, 0.6);
          background: rgba(255,255,255,0.12);
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
        }
        input::placeholder { color: rgba(255,255,255,0.4); }
        select option { background: #1a1a2e; color: #fff; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }
      `}</style>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '30px',
          animation: 'fadeIn 0.5s ease'
        }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '700',
            margin: '0 0 8px 0',
            background: 'linear-gradient(135deg, #fff 0%, #a0a0a0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            IRON LOG
          </h1>
          <p style={{ 
            color: 'rgba(255,255,255,0.5)', 
            margin: 0,
            fontSize: '14px',
            letterSpacing: '2px'
          }}>
            TRACK YOUR PROGRESS
          </p>
        </div>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '24px',
          background: 'rgba(255,255,255,0.05)',
          padding: '6px',
          borderRadius: '16px'
        }}>
          {[
            { id: 'log', label: 'Log Workout' },
            { id: 'history', label: 'History' },
            { id: 'progress', label: 'Progress' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                borderRadius: '12px',
                background: view === tab.id 
                  ? 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)' 
                  : 'transparent',
                color: view === tab.id ? '#fff' : 'rgba(255,255,255,0.5)',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Log View */}
        {view === 'log' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '20px',
              padding: '24px',
              marginBottom: '20px',
              border: '1px solid rgba(255,255,255,0.08)'
            }}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '13px',
                  fontWeight: '500'
                }}>DATE</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '13px',
                  fontWeight: '500'
                }}>MUSCLE GROUP</label>
                <select
                  value={selectedMuscle}
                  onChange={e => {
                    setSelectedMuscle(e.target.value);
                    setFormData({...formData, exercise: ''});
                  }}
                >
                  <option value="All">All Muscle Groups</option>
                  {MUSCLE_GROUPS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '13px',
                  fontWeight: '500'
                }}>EXERCISE</label>
                <input
                  type="text"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{ marginBottom: '8px' }}
                />
                <select
                  value={formData.exercise}
                  onChange={e => setFormData({...formData, exercise: e.target.value})}
                >
                  <option value="">Select exercise...</option>
                  {filteredExercises.map(e => (
                    <option key={e.name} value={e.name}>{e.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '13px',
                    fontWeight: '500'
                  }}>WEIGHT (lbs)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: e.target.value})}
                  />
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '13px',
                    fontWeight: '500'
                  }}>REPS</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.reps}
                    onChange={e => setFormData({...formData, reps: e.target.value})}
                  />
                </div>
                <div>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '13px',
                    fontWeight: '500'
                  }}>SETS</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.sets}
                    onChange={e => setFormData({...formData, sets: e.target.value})}
                  />
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.exercise || !formData.weight || !formData.reps || !formData.sets}
                style={{
                  width: '100%',
                  padding: '16px',
                  border: 'none',
                  borderRadius: '14px',
                  background: formData.exercise && formData.weight && formData.reps && formData.sets
                    ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                    : 'rgba(255,255,255,0.1)',
                  color: formData.exercise && formData.weight && formData.reps && formData.sets
                    ? '#fff'
                    : 'rgba(255,255,255,0.3)',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: formData.exercise && formData.weight && formData.reps && formData.sets
                    ? 'pointer'
                    : 'not-allowed',
                  transition: 'all 0.2s ease'
                }}
              >
                LOG WORKOUT
              </button>
            </div>

            {/* Today's Summary */}
            {logs.filter(l => l.date === formData.date).length > 0 && (
              <div style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <h3 style={{ 
                  margin: '0 0 16px 0', 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.6)',
                  fontWeight: '600',
                  letterSpacing: '1px'
                }}>
                  TODAY'S WORKOUT
                </h3>
                {logs.filter(l => l.date === formData.date).map(log => (
                  <div key={log.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <div>
                      <div style={{ fontWeight: '500', marginBottom: '4px' }}>{log.exercise}</div>
                      <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                        {log.weight} lbs × {log.reps} reps × {log.sets} sets
                      </div>
                    </div>
                    <button
                      onClick={() => deleteLog(log.id)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.2)',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        color: '#EF4444',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* History View */}
        {view === 'history' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {getRecentLogs().length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'rgba(255,255,255,0.4)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏋️</div>
                <div>No workouts logged yet</div>
                <div style={{ fontSize: '14px', marginTop: '8px' }}>Start tracking your progress!</div>
              </div>
            ) : (
              <div style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <h3 style={{ 
                  margin: '0 0 16px 0', 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.6)',
                  fontWeight: '600',
                  letterSpacing: '1px'
                }}>
                  RECENT WORKOUTS
                </h3>
                {getRecentLogs().map((log, idx) => (
                  <div key={log.id} style={{
                    padding: '16px 0',
                    borderBottom: idx < getRecentLogs().length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none'
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px'
                    }}>
                      <div>
                        <div style={{ fontWeight: '500', marginBottom: '4px' }}>{log.exercise}</div>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: '600',
                          background: `${MUSCLE_COLORS[log.muscle]}20`,
                          color: MUSCLE_COLORS[log.muscle]
                        }}>
                          {log.muscle}
                        </span>
                      </div>
                      <div style={{ 
                        fontSize: '13px', 
                        color: 'rgba(255,255,255,0.4)',
                        textAlign: 'right'
                      }}>
                        {new Date(log.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      gap: '20px',
                      fontSize: '14px',
                      color: 'rgba(255,255,255,0.7)'
                    }}>
                      <span><strong>{log.weight}</strong> lbs</span>
                      <span><strong>{log.reps}</strong> reps</span>
                      <span><strong>{log.sets}</strong> sets</span>
                      <span style={{ color: '#10B981' }}>
                        <strong>{log.weight * log.reps * log.sets}</strong> vol
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Progress View */}
        {view === 'progress' && (
          <div style={{ animation: 'fadeIn 0.3s ease' }}>
            {getExercisesWithLogs().length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'rgba(255,255,255,0.4)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📈</div>
                <div>No progress to show yet</div>
                <div style={{ fontSize: '14px', marginTop: '8px' }}>Log some workouts to see your gains!</div>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '16px' }}>
                  <select
                    value={selectedExercise}
                    onChange={e => setSelectedExercise(e.target.value)}
                    style={{ marginBottom: '8px' }}
                  >
                    <option value="">Select exercise to view progress...</option>
                    {getExercisesWithLogs().map(e => (
                      <option key={e.name} value={e.name}>{e.name}</option>
                    ))}
                  </select>
                </div>

                {selectedExercise && getProgressData(selectedExercise).length > 0 && (
                  <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '20px',
                    padding: '20px',
                    marginBottom: '20px',
                    border: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <h3 style={{ 
                      margin: '0 0 20px 0', 
                      fontSize: '16px',
                      fontWeight: '600'
                    }}>
                      {selectedExercise}
                    </h3>
                    
                    <div style={{ marginBottom: '24px' }}>
                      <div style={{ 
                        fontSize: '12px', 
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '8px',
                        fontWeight: '500'
                      }}>WEIGHT PROGRESSION</div>
                      <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={getProgressData(selectedExercise)}>
                          <defs>
                            <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis 
                            dataKey="date" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                            width={40}
                          />
                          <Tooltip 
                            contentStyle={{
                              background: 'rgba(0,0,0,0.9)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              borderRadius: '8px',
                              color: '#fff'
                            }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="weight" 
                            stroke="#3B82F6" 
                            strokeWidth={2}
                            fill="url(#weightGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <div style={{ 
                        fontSize: '12px', 
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '8px',
                        fontWeight: '500'
                      }}>VOLUME (weight × reps × sets)</div>
                      <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={getProgressData(selectedExercise)}>
                          <defs>
                            <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis 
                            dataKey="date" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                          />
                          <YAxis 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                            width={50}
                          />
                          <Tooltip 
                            contentStyle={{
                              background: 'rgba(0,0,0,0.9)',
                              border: '1px solid rgba(255,255,255,0.1)',
                              borderRadius: '8px',
                              color: '#fff'
                            }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="volume" 
                            stroke="#10B981" 
                            strokeWidth={2}
                            fill="url(#volumeGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* Exercise Summary Cards */}
                <div style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '20px',
                  padding: '20px',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}>
                  <h3 style={{ 
                    margin: '0 0 16px 0', 
                    fontSize: '14px', 
                    color: 'rgba(255,255,255,0.6)',
                    fontWeight: '600',
                    letterSpacing: '1px'
                  }}>
                    ALL EXERCISES
                  </h3>
                  {getExercisesWithLogs().map((e, idx) => (
                    <div 
                      key={e.name}
                      onClick={() => setSelectedExercise(e.name)}
                      style={{
                        padding: '14px 0',
                        borderBottom: idx < getExercisesWithLogs().length - 1 
                          ? '1px solid rgba(255,255,255,0.08)' 
                          : 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <div style={{ 
                            fontWeight: '500', 
                            marginBottom: '4px',
                            color: selectedExercise === e.name ? '#3B82F6' : '#fff'
                          }}>
                            {e.name}
                          </div>
                          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
                            {e.totalSessions} session{e.totalSessions !== 1 ? 's' : ''} • 
                            Last: {e.latestWeight} lbs
                          </div>
                        </div>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '11px',
                          fontWeight: '600',
                          background: `${MUSCLE_COLORS[e.muscle]}20`,
                          color: MUSCLE_COLORS[e.muscle]
                        }}>
                          {e.muscle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Stats Footer */}
        <div style={{
          marginTop: '24px',
          padding: '16px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'space-around',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3B82F6' }}>
              {logs.length}
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>
              TOTAL LOGS
            </div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#10B981' }}>
              {new Set(logs.map(l => l.exercise)).size}
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>
              EXERCISES
            </div>
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#F59E0B' }}>
              {new Set(logs.map(l => l.date)).size}
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' }}>
              WORKOUT DAYS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
