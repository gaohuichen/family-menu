import { Dish, DailyMenu, Nutrition, UserPreferences, MealType } from '../types';
import { dishes } from '../data/dishes';

const defaultPreferences: UserPreferences = {
  familySize: 3,
  spicyLevel: 'mild',
  dietaryRestrictions: [],
  favoriteCuisines: ['chinese'],
  dislikedIngredients: [],
  cookingSkill: 'intermediate',
  maxCookingTime: 60
};

const idealDailyNutrition: Nutrition = {
  calories: 2000,
  protein: 60,
  carbs: 250,
  fat: 65,
  fiber: 25,
  vitaminA: 800,
  vitaminC: 100,
  calcium: 800,
  iron: 15
};

const addNutrition = (a: Nutrition, b: Nutrition): Nutrition => ({
  calories: a.calories + b.calories,
  protein: a.protein + b.protein,
  carbs: a.carbs + b.carbs,
  fat: a.fat + b.fat,
  fiber: a.fiber + b.fiber,
  vitaminA: (a.vitaminA || 0) + (b.vitaminA || 0),
  vitaminC: (a.vitaminC || 0) + (b.vitaminC || 0),
  calcium: (a.calcium || 0) + (b.calcium || 0),
  iron: (a.iron || 0) + (b.iron || 0)
});

const getEmptyNutrition = (): Nutrition => ({
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
  fiber: 0,
  vitaminA: 0,
  vitaminC: 0,
  calcium: 0,
  iron: 0
});

const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const filterDishesByPreferences = (dishList: Dish[], preferences: UserPreferences): Dish[] => {
  return dishList.filter(dish => {
    if (dish.cookingTime > preferences.maxCookingTime) return false;
    
    if (preferences.spicyLevel === 'none' && dish.tasteProfile.includes('spicy')) return false;
    
    if (dish.tasteProfile.includes('spicy') && preferences.spicyLevel === 'mild') {
      const spicyDishes = dishList.filter(d => d.tasteProfile.includes('spicy'));
      if (spicyDishes.indexOf(dish) > 2) return false;
    }
    
    for (const ingredient of dish.ingredients) {
      for (const disliked of preferences.dislikedIngredients) {
        if (ingredient.includes(disliked)) return false;
      }
    }
    
    return true;
  });
};

const selectDishesForMeal = (
  availableDishes: Dish[],
  mealType: MealType,
  count: number,
  usedIds: Set<string>,
  _preferences: UserPreferences
): Dish[] => {
  const mealDishes = availableDishes.filter(d => 
    d.mealType.includes(mealType) && !usedIds.has(d.id)
  );
  
  const shuffled = shuffleArray(mealDishes);
  const selected: Dish[] = [];
  
  const hasMeat = (dishes: Dish[]) => dishes.some(d => d.tags.includes('肉类') || d.tags.includes('海鲜'));
  const hasVeggie = (dishes: Dish[]) => dishes.some(d => d.tags.includes('素菜'));
  const hasSoup = (dishes: Dish[]) => dishes.some(d => d.tags.includes('汤品'));
  
  for (const dish of shuffled) {
    if (selected.length >= count) break;
    
    if (mealType === 'dinner' || mealType === 'lunch') {
      if (count >= 3) {
        if (!hasMeat(selected) && (dish.tags.includes('肉类') || dish.tags.includes('海鲜'))) {
          selected.push(dish);
          usedIds.add(dish.id);
        } else if (!hasVeggie(selected) && dish.tags.includes('素菜')) {
          selected.push(dish);
          usedIds.add(dish.id);
        } else if (!hasSoup(selected) && dish.tags.includes('汤品') && selected.length >= 2) {
          selected.push(dish);
          usedIds.add(dish.id);
        } else if (selected.length >= 2 && !dish.tags.includes('汤品')) {
          selected.push(dish);
          usedIds.add(dish.id);
        }
      } else {
        selected.push(dish);
        usedIds.add(dish.id);
      }
    } else {
      selected.push(dish);
      usedIds.add(dish.id);
    }
  }
  
  while (selected.length < count) {
    const remaining = shuffled.filter(d => !usedIds.has(d.id));
    if (remaining.length === 0) break;
    selected.push(remaining[0]);
    usedIds.add(remaining[0].id);
  }
  
  return selected;
};

export const generateDailyMenu = (
  date: string,
  preferences: UserPreferences = defaultPreferences
): DailyMenu => {
  const filteredDishes = filterDishesByPreferences(dishes, preferences);
  const usedIds = new Set<string>();
  
  const breakfast = selectDishesForMeal(filteredDishes, 'breakfast', 2, usedIds, preferences);
  const lunch = selectDishesForMeal(filteredDishes, 'lunch', 3, usedIds, preferences);
  const dinner = selectDishesForMeal(filteredDishes, 'dinner', 3, usedIds, preferences);
  
  const allDishes = [...breakfast, ...lunch, ...dinner];
  const totalNutrition = allDishes.reduce(
    (sum, dish) => addNutrition(sum, dish.nutrition),
    getEmptyNutrition()
  );
  
  return {
    date,
    breakfast,
    lunch,
    dinner,
    totalNutrition
  };
};

export const generateWeeklyPlan = (
  startDate: string,
  preferences: UserPreferences = defaultPreferences
): DailyMenu[] => {
  const menus: DailyMenu[] = [];
  const start = new Date(startDate);
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    menus.push(generateDailyMenu(dateStr, preferences));
  }
  
  return menus;
};

export const calculateNutritionScore = (nutrition: Nutrition): number => {
  const ratios = {
    calories: Math.min(nutrition.calories / idealDailyNutrition.calories, 1.2),
    protein: Math.min(nutrition.protein / idealDailyNutrition.protein, 1.2),
    carbs: Math.min(nutrition.carbs / idealDailyNutrition.carbs, 1.2),
    fat: Math.min(nutrition.fat / idealDailyNutrition.fat, 1.2),
    fiber: Math.min(nutrition.fiber / idealDailyNutrition.fiber, 1.2)
  };
  
  const avgRatio = Object.values(ratios).reduce((a, b) => a + b, 0) / 5;
  return Math.round(avgRatio * 100);
};

export const getNutritionAnalysis = (nutrition: Nutrition): string[] => {
  const analysis: string[] = [];
  
  if (nutrition.protein < idealDailyNutrition.protein * 0.8) {
    analysis.push('蛋白质摄入偏低，建议增加肉类、蛋类或豆制品');
  }
  if (nutrition.fiber < idealDailyNutrition.fiber * 0.8) {
    analysis.push('膳食纤维不足，建议多吃蔬菜水果');
  }
  if (nutrition.vitaminC && nutrition.vitaminC < idealDailyNutrition.vitaminC! * 0.8) {
    analysis.push('维生素C摄入不足，建议增加新鲜蔬果');
  }
  if (nutrition.calories > idealDailyNutrition.calories * 1.2) {
    analysis.push('热量摄入偏高，注意控制食量');
  }
  if (nutrition.fat > idealDailyNutrition.fat * 1.2) {
    analysis.push('脂肪摄入偏高，建议清淡饮食');
  }
  
  if (analysis.length === 0) {
    analysis.push('今日营养搭配均衡，继续保持！');
  }
  
  return analysis;
};

export const refreshDish = (
  currentMenu: DailyMenu,
  mealType: MealType,
  dishIndex: number,
  preferences: UserPreferences = defaultPreferences
): DailyMenu => {
  const filteredDishes = filterDishesByPreferences(dishes, preferences);
  const usedIds = new Set<string>();
  
  currentMenu.breakfast.forEach(d => usedIds.add(d.id));
  currentMenu.lunch.forEach(d => usedIds.add(d.id));
  currentMenu.dinner.forEach(d => usedIds.add(d.id));
  
  const mealDishes = filteredDishes.filter(d => 
    d.mealType.includes(mealType) && !usedIds.has(d.id)
  );
  
  const shuffled = shuffleArray(mealDishes);
  const newDish = shuffled[0];
  
  if (!newDish) return currentMenu;
  
  const newMenu = { ...currentMenu };
  if (mealType === 'breakfast') {
    newMenu.breakfast = [...newMenu.breakfast];
    newMenu.breakfast[dishIndex] = newDish;
  } else if (mealType === 'lunch') {
    newMenu.lunch = [...newMenu.lunch];
    newMenu.lunch[dishIndex] = newDish;
  } else {
    newMenu.dinner = [...newMenu.dinner];
    newMenu.dinner[dishIndex] = newDish;
  }
  
  const allDishes = [...newMenu.breakfast, ...newMenu.lunch, ...newMenu.dinner];
  newMenu.totalNutrition = allDishes.reduce(
    (sum, dish) => addNutrition(sum, dish.nutrition),
    getEmptyNutrition()
  );
  
  return newMenu;
};

export { defaultPreferences, idealDailyNutrition };
