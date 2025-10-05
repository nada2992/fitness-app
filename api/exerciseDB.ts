export const fetchExercisesByBodyParts = async (bodyPart: string) => {
  try {
    console.log(`🔄 Fetching exercises for: ${bodyPart}`);
    const response = await fetch(
      `http://192.168.0.105:5000/api/exercises/bodypart/${bodyPart.toLowerCase()}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      }
    );

    console.log(`📊 Response status: ${response.status}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(`✅ Found ${data.length} exercises`);
    return data;
  } catch (error) {
    console.error("❌ Error fetching exercises:", error);
    // Return fallback data when API fails
    return getFallbackExercises(bodyPart);
  }
};

// Updated fallback data with proper GIF assignments
const getFallbackExercises = (bodyPart: string) => {
  const fallbackExercises = {
    back: [
      {
        id: 1,
        name: "Incline Hammer Curls",
        bodyPart: "back",
        gifUrl: "http://192.168.0.105:5000/assets/back.gif",
        instructions:
          "Grab the bar with palms facing away, Pull yourself up until chin is above bar, Lower yourself slowly",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 2,
        name: "Bent Over Row",
        bodyPart: "back",
        gifUrl: "http://192.168.0.105:5000/assets/back2.gif",
        instructions:
          "Bend at hips with straight back, Pull weights to your chest, Lower slowly",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 3,
        name: "One Arm Dumbbell Row",
        bodyPart: "back",
        gifUrl: "http://192.168.0.105:5000/assets/back3.gif",
        instructions:
          "Bend at hips with straight back, Pull weights to your chest, Lower slowly",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 4,
        name: "Quick Over Row",
        bodyPart: "back",
        gifUrl: "http://192.168.0.105:5000/assets/back4.gif",
        instructions:
          "Bend at hips with straight back, Pull weights to your chest, Lower slowly",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    chest: [
      {
        id: 5,
        name: "Push Up",
        bodyPart: "chest",
        gifUrl: "http://192.168.0.105:5000/assets/chest.gif", // Fixed: chest.gif
        instructions:
          "Place hands shoulder-width apart, Lower body until chest nearly touches floor, Push back up",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 7,
        name: "Bench Press",
        bodyPart: "chest",
        gifUrl: "http://192.168.0.105:5000/assets/chest3.gif",
        instructions:
          "Lie on bench with feet flat, Lower bar to chest, Press back to starting position",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    legs: [
      {
        id: 8,
        name: "Squat",
        bodyPart: "legs",
        gifUrl: "http://192.168.0.105:5000/assets/leg.gif",
        instructions:
          "Stand with feet shoulder-width apart, Lower hips back and down, Keep chest up and back straight",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 9,
        name: "Lunges",
        bodyPart: "legs",
        gifUrl: "http://192.168.0.105:5000/assets/leg2.gif",
        instructions:
          "Step forward with one leg, Lower hips until both knees bent at 90°, Push back to start",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    Plank: [
      {
        id: 10,
        name: "Jumping Jacks",
        bodyPart: "Plank",
        gifUrl: "http://192.168.0.105:5000/assets/cardio.gif",
        instructions:
          "Stand with feet together and arms at sides, Jump while spreading legs and raising arms, Return to starting position",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
      {
        id: 11,
        name: "High Knees",
        bodyPart: "Plank",
        gifUrl: "http://192.168.0.105:5000/assets/cardio2.gif",
        instructions:
          "Stand in place, Run while bringing knees to chest level, Maintain quick pace",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    arms: [
      {
        id: 12,
        name: "Wrist Curls",
        bodyPart: "lower arms",
        gifUrl: "http://192.168.0.105:5000/assets/arm.gif",
        instructions:
          "Sit with forearm on thigh, Curl weight using only wrist, Lower slowly back down",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    cardio: [
      {
        id: 13,
        name: "Calf Raises",
        bodyPart: "lower legs",
        gifUrl: "http://192.168.0.105:5000/assets/cardio.gif",
        instructions:
          "Stand on edge of step, Raise heels as high as possible, Lower heels below step level",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
    neck: [
      {
        id: 14,
        name: "Neck Tilts",
        bodyPart: "neck",
        gifUrl: "http://192.168.0.105:5000/assets/neck.gif",
        instructions:
          "Sit or stand with straight back, Gently tilt head to each side, Hold for 10-15 seconds",
        type: "strength",
        target: "biceps",
        equipment: "dumbbell",
        difficulty: "beginner",
      },
    ],
  };

  return (
    fallbackExercises[
      bodyPart.toLowerCase() as keyof typeof fallbackExercises
    ] || []
  );
};
