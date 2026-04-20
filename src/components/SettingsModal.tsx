import { useState } from 'react';
import { UserPreferences, CuisineType } from '../types';
import { X, Users, Flame, Utensils, Clock } from 'lucide-react';

interface SettingsModalProps {
  preferences: UserPreferences;
  onClose: () => void;
  onSave: (preferences: UserPreferences) => void;
}

function SettingsModal({ preferences, onClose, onSave }: SettingsModalProps) {
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(localPreferences);
    onClose();
  };

  const cuisineOptions: { value: CuisineType; label: string }[] = [
    { value: 'chinese', label: '中餐' },
    { value: 'western', label: '西餐' },
    { value: 'japanese', label: '日料' },
    { value: 'korean', label: '韩餐' },
    { value: 'other', label: '其他' },
  ];

  const spicyOptions = [
    { value: 'none', label: '不吃辣' },
    { value: 'mild', label: '微辣' },
    { value: 'medium', label: '中辣' },
    { value: 'hot', label: '重辣' },
  ];

  const skillOptions = [
    { value: 'beginner', label: '新手' },
    { value: 'intermediate', label: '进阶' },
    { value: 'advanced', label: '高手' },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">偏好设置</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="settings-section">
              <label className="settings-label">
                <Users size={18} style={{ marginRight: 8 }} />
                家庭人数
              </label>
              <input
                type="number"
                min="1"
                max="10"
                className="settings-input"
                value={localPreferences.familySize}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  familySize: parseInt(e.target.value) || 1
                })}
              />
            </div>

            <div className="settings-section">
              <label className="settings-label">
                <Flame size={18} style={{ marginRight: 8 }} />
                辣度偏好
              </label>
              <select
                className="settings-select"
                value={localPreferences.spicyLevel}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  spicyLevel: e.target.value as UserPreferences['spicyLevel']
                })}
              >
                {spicyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-section">
              <label className="settings-label">
                <Utensils size={18} style={{ marginRight: 8 }} />
                喜欢的菜系
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {cuisineOptions.map((option) => (
                  <label key={option.value} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <input
                      type="checkbox"
                      checked={localPreferences.favoriteCuisines.includes(option.value)}
                      onChange={(e) => {
                        const cuisines = e.target.checked
                          ? [...localPreferences.favoriteCuisines, option.value]
                          : localPreferences.favoriteCuisines.filter((c) => c !== option.value);
                        setLocalPreferences({ ...localPreferences, favoriteCuisines: cuisines });
                      }}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="settings-section">
              <label className="settings-label">
                <Clock size={18} style={{ marginRight: 8 }} />
                最大烹饪时间（分钟）
              </label>
              <input
                type="number"
                min="15"
                max="180"
                className="settings-input"
                value={localPreferences.maxCookingTime}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  maxCookingTime: parseInt(e.target.value) || 60
                })}
              />
            </div>

            <div className="settings-section">
              <label className="settings-label">烹饪水平</label>
              <select
                className="settings-select"
                value={localPreferences.cookingSkill}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  cookingSkill: e.target.value as UserPreferences['cookingSkill']
                })}
              >
                {skillOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="settings-section">
              <label className="settings-label">忌口食材（用逗号分隔）</label>
              <input
                type="text"
                className="settings-input"
                placeholder="例如：香菜, 芹菜, 肥肉"
                value={localPreferences.dislikedIngredients.join(', ')}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  dislikedIngredients: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })}
              />
            </div>

            <div className="settings-section">
              <label className="settings-label">饮食限制（用逗号分隔）</label>
              <input
                type="text"
                className="settings-input"
                placeholder="例如：素食, 低糖, 低盐"
                value={localPreferences.dietaryRestrictions.join(', ')}
                onChange={(e) => setLocalPreferences({
                  ...localPreferences,
                  dietaryRestrictions: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                })}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="btn btn-primary">
              保存设置
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SettingsModal;
