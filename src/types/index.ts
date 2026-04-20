export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitaminA?: number;
  vitaminC?: number;
  calcium?: number;
  iron?: number;
  zinc?: number;
  omega3?: number;
  collagen?: number;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner';
export type CuisineType = 'chinese' | 'western' | 'japanese' | 'korean' | 'other';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;
export type TasteProfile = 'spicy' | 'sweet' | 'sour' | 'salty' | 'light' | 'rich';

export type Blogger = 
  | '村驴'
  | '美食作家王刚'
  | '东北雨姐'
  | '东北老妹'
  | '夏叔厨房'
  | '川味小厨阿伟'
  | '英子农家美食'
  | '小罗美食'
  | '厚皮橙'
  | '小马美食厨房'
  | '日食记'
  | '其他';

export interface Dish {
  id: string;
  name: string;
  description: string;
  blogger: Blogger[];
  difficultyLevel: DifficultyLevel;
  ingredients: string[];
  steps: string[];
  nutrition: Nutrition;
  mealType: MealType[];
  cuisineType: CuisineType;
  difficulty: Difficulty;
  tasteProfile: TasteProfile[];
  cookingTime: number;
  servings: number;
  imageUrl?: string;
  tags: string[];
  season?: string[];
}

export interface DailyMenu {
  date: string;
  breakfast: Dish[];
  lunch: Dish[];
  dinner: Dish[];
  totalNutrition: Nutrition;
}

export interface UserPreferences {
  familySize: number;
  spicyLevel: 'none' | 'mild' | 'medium' | 'hot';
  dietaryRestrictions: string[];
  favoriteCuisines: CuisineType[];
  dislikedIngredients: string[];
  cookingSkill: 'beginner' | 'intermediate' | 'advanced';
  maxCookingTime: number;
}

export interface WeeklyPlan {
  weekStart: string;
  days: DailyMenu[];
}

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  1: '⭐小白零失败',
  2: '⭐⭐简单家常',
  3: '⭐⭐⭐需要调味火候',
  4: '⭐⭐⭐⭐慢炖/炒糖色',
  5: '⭐⭐⭐⭐⭐宴席大菜'
};
