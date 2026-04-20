import { Dish, MealType, DIFFICULTY_LABELS } from '../types';
import { RefreshCw, Heart, Clock } from 'lucide-react';

interface DailyMenuCardProps {
  title: string;
  mealType: MealType;
  dishes: Dish[];
  onRefreshDish: (mealType: MealType, dishIndex: number) => void;
  onDishClick: (dish: Dish) => void;
  onToggleFavorite: (dishId: string) => void;
  favorites: string[];
  icon: string;
}

function DailyMenuCard({
  title,
  mealType,
  dishes,
  onRefreshDish,
  onDishClick,
  onToggleFavorite,
  favorites,
  icon
}: DailyMenuCardProps) {
  return (
    <div className="meal-card">
      <div className="meal-header">
        <span className="meal-icon">{icon}</span>
        <h2 className="meal-title">{title}</h2>
      </div>
      <div className="dish-list">
        {dishes.map((dish, index) => (
          <div key={dish.id} className="dish-item">
            <div className="dish-info" onClick={() => onDishClick(dish)}>
              <div className="dish-name">{dish.name}</div>
              <div className="dish-blogger">
                {dish.blogger && dish.blogger.length > 0 && (
                  <span className="blogger-tag">{dish.blogger[0]}</span>
                )}
                {dish.difficultyLevel && (
                  <span className="difficulty-tag">{DIFFICULTY_LABELS[dish.difficultyLevel]}</span>
                )}
              </div>
              <div className="dish-meta">
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={12} />
                  {dish.cookingTime}分钟
                </span>
                <span>{dish.nutrition.calories}卡</span>
              </div>
            </div>
            <div className="dish-actions">
              <button
                className={`dish-action-btn favorite ${favorites.includes(dish.id) ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(dish.id);
                }}
                title={favorites.includes(dish.id) ? '取消收藏' : '收藏'}
              >
                <Heart size={16} fill={favorites.includes(dish.id) ? 'currentColor' : 'none'} />
              </button>
              <button
                className="dish-action-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onRefreshDish(mealType, index);
                }}
                title="换一道菜"
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyMenuCard;
