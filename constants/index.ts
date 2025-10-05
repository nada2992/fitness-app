export const sliderImages = [
  require("@/assets/images/slide1.png"),
  require("@/assets/images/slide2.png"),
  require("@/assets/images/slide3.png"),
  require("@/assets/images/slide4.png"),
  require("@/assets/images/slide5.png"),
];

export const bodyParts = [
  { name: "back", image: require("@/assets/images/back.png") },
  { name: "cardio", image: require("@/assets/images/cardio.png") },
  { name: "arms", image: require("@/assets/images/lowerArms.png") },
  { name: "legs", image: require("@/assets/images/lowerLegs.png") },
  { name: "chest", image: require("@/assets/images/chest.png") },
  { name: "neck", image: require("@/assets/images/neck.png") },
];

export const demoExercises = [
  {
    id: "incline-hammer-curls", // Added a unique ID
    name: "Incline Hammer Curls",
    type: "strength",
    target: "biceps", // Renamed 'muscle' to 'target' to match our app's structure
    equipment: "dumbbell",
    difficulty: "beginner",
    instructions:
      "Seat yourself on an incline bench with a dumbbell in each hand. You should pressed firmly against the back with your feet together. Allow the dumbbells to hang straight down at your side, holding them with a neutral grip. This will be your starting position. Initiate the movement by flexing at theelbow, attempting to keep the upper arm stationary. Continue to the top of the movement and pause, then slowly return to the start position.",
    gifUrl: "https://v2.exercisedb.io/image/0001.gif",
    secondaryMuscles: "forearms", // Added for data completeness
  },
  {
    id: "wide-grip-barbell-curl", // Added a unique ID
    name: "Wide-grip barbell curl",
    type: "strength",
    target: "biceps", // Renamed 'muscle' to 'target'
    equipment: "barbell",
    difficulty: "beginner",
    instructions:
      "Stand up with your torso upright while holding a barbell at the wide outer handle. The palm of your hands should be facing forward. The elbows should be close to the torso. This will be your starting position. While holding the upper arms stationary, curl the weights forward while contracting the biceps as you breathe out. Tip: Only the forearms should move. Continue the movement until your biceps are fully contracted and the bar is at shoulder level. Hold the contracted position for a second and squeeze the biceps hard. Slowly begin to bring the bar back to starting position as your breathe in. Repeat for the recommended amount of repetitions.  Variations:  You can also perform this movement using an E-Z bar or E-Z attachment hooked to a low pulley. This variation seems to really provide a good contraction at the top of the movement. You may also use the closer grip for variety purposes.",
    gifUrl: "https://v2.exercisedb.io/image/0001.gif",
    secondaryMuscles: "forearms", // Added for data completeness
  },
  // You can add more exercises for other body parts here
  {
    id: "barbell-bench-press",
    name: "Barbell Bench Press",
    type: "strength",
    target: "chest",
    equipment: "barbell",
    difficulty: "beginner",
    instructions:
      "Lie on a flat bench, grab the barbell with a medium-width grip, and lift it from the rack. Lower the bar to your mid-chest, then press it back up to the starting position.",
    gifUrl: "https://v2.exercisedb.io/image/0001.gif",
    secondaryMuscles: "shoulders, triceps",
  },
];
