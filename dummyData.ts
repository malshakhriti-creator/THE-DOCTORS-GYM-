// Dummy data for The Doctor's Gym Health App Demo

import { User, HealthScore, DailyStats, Meal, Exercise, WorkoutProgram, MedicalRecord, ClinicVisit, Reward, Notification } from '../types';

export const dummyUser: User = {
  id: '1',
  name: 'Mohammad Al-Rashid',
  email: 'mohammad.alrashid@email.ae',
  avatar: '/images/people_working_out_10.jpeg',
  age: 32,
  height: 175,
  weight: 78,
  bmi: 25.5,
  bodyFat: 15.2,
  muscleMass: 42.8,
  chronicConditions: ['Mild Hypertension']
};

export const dummyHealthScore: HealthScore = {
  overall: 87,
  steps: 92,
  nutrition: 78,
  sleep: 85,
  hydration: 90,
  exercise: 88
};

export const dummyDailyStats: DailyStats = {
  date: new Date().toISOString().split('T')[0],
  steps: 8247,
  stepsGoal: 10000,
  caloriesIn: 1650,
  caloriesOut: 1850,
  caloriesGoal: 2000,
  sleepHours: 7.5,
  sleepGoal: 8,
  waterIntake: 2100,
  waterGoal: 2500
};

export const dummyMeals: Meal[] = [
  {
    id: '1',
    name: 'Oatmeal with Fresh Berries',
    calories: 320,
    type: 'breakfast',
    time: '07:30',
    photo: '/images/healthy_nutrition_8.jpeg'
  },
  {
    id: '2',
    name: 'Colorful Buddha Bowl',
    calories: 450,
    type: 'lunch',
    time: '13:00',
    photo: '/images/healthy_nutrition_2.jpeg'
  },
  {
    id: '3',
    name: 'Balanced Dinner Plate',
    calories: 380,
    type: 'dinner',
    time: '19:00',
    photo: '/images/healthy_nutrition_1.jpeg'
  },
  {
    id: '4',
    name: 'Healthy Smoothie Bowl',
    calories: 150,
    type: 'snack',
    time: '15:30',
    photo: '/images/healthy_nutrition_3.jpeg'
  },
  {
    id: '5',
    name: 'High Protein Meal Prep',
    calories: 480,
    type: 'lunch',
    time: '12:30',
    photo: '/images/healthy_nutrition_4.png'
  },
  {
    id: '6',
    name: 'Grilled Salmon & Vegetables',
    calories: 420,
    type: 'dinner',
    time: '18:45',
    photo: '/images/healthy_nutrition_7.jpeg'
  },
  {
    id: '7',
    name: 'Fresh Fruit Bowl',
    calories: 180,
    type: 'snack',
    time: '10:15',
    photo: '/images/healthy_nutrition_9.jpeg'
  },
  {
    id: '8',
    name: 'Protein Power Bowl',
    calories: 520,
    type: 'lunch',
    time: '13:15',
    photo: '/images/healthy_nutrition_6.jpeg'
  }
];

export const dummyExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    targetMuscle: 'Chest, Shoulders, Triceps',
    duration: 3,
    difficulty: 'beginner',
    instructions: [
      'Start in a plank position with hands shoulder-width apart',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core engaged throughout the movement'
    ],
    commonMistakes: [
      'Sagging hips',
      'Flaring elbows too wide',
      'Not going full range of motion'
    ],
    imageUrl: '/images/people_working_out_8.jpeg'
  },
  {
    id: '2',
    name: 'Squats',
    targetMuscle: 'Quadriceps, Glutes, Hamstrings',
    duration: 4,
    difficulty: 'beginner',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Push through heels to return to standing'
    ],
    commonMistakes: [
      'Knees caving inward',
      'Not going deep enough',
      'Leaning too far forward'
    ],
    imageUrl: '/images/people_working_out_5.jpeg'
  },
  {
    id: '3',
    name: 'Plank',
    targetMuscle: 'Core, Shoulders, Back',
    duration: 2,
    difficulty: 'intermediate',
    instructions: [
      'Start in a push-up position',
      'Hold your body in a straight line',
      'Engage your core muscles',
      'Breathe normally while holding'
    ],
    commonMistakes: [
      'Sagging hips',
      'Raising hips too high',
      'Holding breath'
    ],
    imageUrl: '/images/people_working_out_7.jpeg'
  },
  {
    id: '4',
    name: 'Dumbbell Rows',
    targetMuscle: 'Back, Biceps',
    duration: 4,
    difficulty: 'intermediate',
    instructions: [
      'Hold dumbbells with arms extended',
      'Pull weights to your chest',
      'Squeeze shoulder blades together',
      'Lower with control'
    ],
    commonMistakes: [
      'Using momentum',
      'Not engaging core',
      'Partial range of motion'
    ],
    imageUrl: '/images/people_working_out_1.jpeg'
  },
  {
    id: '5',
    name: 'Kettlebell Swings',
    targetMuscle: 'Glutes, Hamstrings, Core',
    duration: 3,
    difficulty: 'intermediate',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Swing kettlebell between legs',
      'Drive hips forward explosively',
      'Let kettlebell swing to chest level'
    ],
    commonMistakes: [
      'Using arms instead of hips',
      'Squatting instead of hinging',
      'Swinging too high'
    ],
    imageUrl: '/images/people_working_out_2.jpeg'
  },
  {
    id: '6',
    name: 'Battle Ropes',
    targetMuscle: 'Full Body, Cardio',
    duration: 2,
    difficulty: 'advanced',
    instructions: [
      'Hold rope ends with firm grip',
      'Create waves with alternating arms',
      'Keep core engaged',
      'Maintain steady rhythm'
    ],
    commonMistakes: [
      'Using only arms',
      'Standing too close',
      'Irregular rhythm'
    ],
    imageUrl: '/images/people_working_out_4.jpeg'
  }
];

export const dummyWorkoutPrograms: WorkoutProgram[] = [
  {
    id: '1',
    name: 'Fat Loss Circuit',
    description: 'Perfect for beginners looking to lose weight and build endurance',
    duration: 30,
    difficulty: 'beginner',
    category: 'Fat Loss',
    exercises: [dummyExercises[0], dummyExercises[1], dummyExercises[2]],
    imageUrl: '/images/gym_equipment_4.jpeg'
  },
  {
    id: '2',
    name: 'Muscle Building',
    description: 'Build lean muscle mass with this comprehensive program',
    duration: 45,
    difficulty: 'intermediate',
    category: 'Muscle Gain',
    exercises: [dummyExercises[0], dummyExercises[1]],
    imageUrl: '/images/gym_equipment_6.jpeg'
  },
  {
    id: '3',
    name: 'Home Workout',
    description: 'No equipment needed - perfect for home training',
    duration: 25,
    difficulty: 'beginner',
    category: 'Home',
    exercises: [dummyExercises[0], dummyExercises[2]],
    imageUrl: '/images/people_working_out_9.jpeg'
  }
];

export const dummyMedicalRecords: MedicalRecord[] = [
  {
    id: '1',
    type: 'Blood Test',
    date: '2024-11-15',
    doctor: 'Dr. Sarah Al-Zahra',
    clinic: 'Dubai Health Center',
    results: {
      'Hemoglobin': '14.2 g/dL',
      'White Blood Cells': '6,800/μL',
      'Cholesterol': '185 mg/dL',
      'Blood Sugar': '92 mg/dL'
    },
    notes: 'All values within normal range. Continue current lifestyle.',
    status: 'normal'
  },
  {
    id: '2',
    type: 'Blood Pressure Check',
    date: '2024-11-01',
    doctor: 'Dr. Ahmed Hassan',
    clinic: 'Abu Dhabi Medical Center',
    results: {
      'Systolic': '128 mmHg',
      'Diastolic': '82 mmHg',
      'Heart Rate': '72 bpm'
    },
    notes: 'Slightly elevated blood pressure. Recommend reducing sodium intake.',
    status: 'attention'
  }
];

export const dummyClinicVisits: ClinicVisit[] = [
  {
    id: '1',
    date: '2024-12-15',
    time: '10:00 AM',
    doctor: 'Dr. Fatima Al-Mansouri',
    clinic: 'Sharjah Health Center',
    type: 'Monthly Check-up',
    status: 'scheduled',
    notes: 'Regular monthly health assessment'
  }
];

export const dummyRewards: Reward[] = [
  {
    id: '1',
    name: '20% Health Insurance Discount',
    description: 'Save 20% on your next health insurance premium',
    points: 1000,
    category: 'insurance',
    imageUrl: '/images/medical_health_4.jpeg'
  },
  {
    id: '2',
    name: 'Free Gym Day Pass',
    description: 'Enjoy a complimentary day at any participating gym',
    points: 500,
    category: 'gym',
    imageUrl: '/images/gym_equipment_1.jpeg'
  },
  {
    id: '3',
    name: '15% Pharmacy Discount',
    description: 'Save 15% on your next pharmacy purchase',
    points: 300,
    category: 'pharmacy',
    imageUrl: '/images/fitness_supplements_2.jpeg'
  },
  {
    id: '4',
    name: 'Wellness Consultation',
    description: 'Free 30-minute consultation with a wellness expert',
    points: 800,
    category: 'wellness',
    imageUrl: '/images/medical_health_5.jpeg'
  }
];

export const dummyNotifications: Notification[] = [
  {
    id: '1',
    title: 'Time for your medication',
    message: 'Don\'t forget to take your evening medication',
    type: 'medication',
    time: '2 hours ago',
    read: false
  },
  {
    id: '2',
    title: 'Workout reminder',
    message: 'You haven\'t worked out in 2 days. Time to get moving!',
    type: 'workout',
    time: '1 day ago',
    read: false
  },
  {
    id: '3',
    title: 'Health tip',
    message: 'Drinking water first thing in the morning boosts metabolism',
    type: 'tip',
    time: '2 days ago',
    read: true
  }
];

export const healthTips: string[] = [
  "Drinking water first thing in the morning boosts metabolism and helps kickstart your day.",
  "Taking a 10-minute walk after meals can help improve digestion and blood sugar levels.",
  "Getting 7-9 hours of quality sleep is crucial for muscle recovery and overall health.",
  "Eating protein with every meal helps maintain stable blood sugar and supports muscle growth.",
  "Deep breathing exercises for just 5 minutes can reduce stress and lower blood pressure.",
  "Stretching for 10 minutes daily can improve flexibility and reduce risk of injury.",
  "Eating colorful fruits and vegetables ensures you get a variety of essential nutrients.",
  "Regular strength training helps maintain bone density and prevents age-related muscle loss.",
  "Limiting processed foods and choosing whole foods supports better overall health.",
  "Taking breaks from sitting every hour can improve circulation and reduce back pain."
];

export const dummyWeeklySteps = [
  { day: 'Mon', steps: 7850 },
  { day: 'Tue', steps: 9200 },
  { day: 'Wed', steps: 6750 },
  { day: 'Thu', steps: 8900 },
  { day: 'Fri', steps: 10200 },
  { day: 'Sat', steps: 5600 },
  { day: 'Sun', steps: 8247 }
];