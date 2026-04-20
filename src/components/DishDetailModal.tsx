import { Dish, DIFFICULTY_LABELS } from '../types';
import { X, Heart, Clock, Users, Flame, ChefHat } from 'lucide-react';

interface DishDetailModalProps {
  dish: Dish;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: () => void;
}

function DishDetailModal({ dish, isFavorite, onClose, onToggleFavorite }: DishDetailModalProps) {
  const difficultyLabels = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };

  const tasteLabels: Record<string, string> = {
    spicy: '辣',
    sweet: '甜',
    sour: '酸',
    salty: '咸',
    light: '清淡',
    rich: '浓郁'
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">菜品详情</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="dish-detail-header">
            <h3 className="dish-detail-name">{dish.name}</h3>
            <p className="dish-detail-desc">{dish.description}</p>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
              {dish.blogger && dish.blogger.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ChefHat size={16} color="var(--primary-color)" />
                  <span style={{ color: 'var(--primary-color)', fontWeight: 500 }}>
                    {dish.blogger.join(' · ')}
                  </span>
                </div>
              )}
              {dish.difficultyLevel && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>难度:</span>
                  <span style={{ color: '#f59e0b', fontWeight: 500 }}>
                    {DIFFICULTY_LABELS[dish.difficultyLevel]}
                  </span>
                </div>
              )}
            </div>
            
            <div className="dish-tags">
              {dish.tags.map((tag) => (
                <span key={tag} className="dish-tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="dish-detail-section">
            <h4 className="dish-detail-title">
              <ChefHat size={18} />
              食材清单
            </h4>
            <div className="ingredient-list">
              {dish.ingredients.map((ingredient) => (
                <span key={ingredient} className="ingredient-item">{ingredient}</span>
              ))}
            </div>
          </div>

          <div className="dish-detail-section">
            <h4 className="dish-detail-title">烹饪步骤</h4>
            <ol className="steps-list">
              {dish.steps.map((step, index) => (
                <li key={index} className="step-item">{step}</li>
              ))}
            </ol>
          </div>

          <div className="dish-detail-section">
            <h4 className="dish-detail-title">
              <Flame size={18} />
              营养信息
            </h4>
            <div className="dish-detail-nutrition">
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.calories}</div>
                <div className="nutrition-mini-label">卡路里</div>
              </div>
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.protein}g</div>
                <div className="nutrition-mini-label">蛋白质</div>
              </div>
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.carbs}g</div>
                <div className="nutrition-mini-label">碳水</div>
              </div>
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.fat}g</div>
                <div className="nutrition-mini-label">脂肪</div>
              </div>
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.fiber}g</div>
                <div className="nutrition-mini-label">纤维</div>
              </div>
              <div className="nutrition-mini">
                <div className="nutrition-mini-value">{dish.nutrition.calories}</div>
                <div className="nutrition-mini-label">卡路里</div>
              </div>
            </div>
          </div>

          <div className="dish-detail-section">
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={18} color="var(--text-secondary)" />
                <span>烹饪时间: {dish.cookingTime}分钟</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={18} color="var(--text-secondary)" />
                <span>份量: {dish.servings}人份</span>
              </div>
              <div>
                <span>难度: {difficultyLabels[dish.difficulty]}</span>
              </div>
              <div>
                <span>口味: {dish.tasteProfile.map(t => tasteLabels[t]).join('、')}</span>
              </div>
            </div>
          </div>

          <div className="dish-detail-footer">
            <button
              className={`btn ${isFavorite ? 'btn-secondary' : 'btn-primary'}`}
              onClick={onToggleFavorite}
            >
              <Heart 
                size={18} 
                fill={isFavorite ? 'var(--primary-color)' : 'none'}
                style={{ marginRight: 8 }}
              />
              {isFavorite ? '取消收藏' : '收藏菜品'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DishDetailModal;
