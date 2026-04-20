import { useState, useEffect } from 'react';
import { DailyMenu, UserPreferences, MealType } from './types';
import { generateDailyMenu, refreshDish, calculateNutritionScore, getNutritionAnalysis, defaultPreferences } from './utils/menuGenerator';
import Header from './components/Header';
import DailyMenuCard from './components/DailyMenuCard';
import NutritionPanel from './components/NutritionPanel';
import SettingsModal from './components/SettingsModal';
import DishDetailModal from './components/DishDetailModal';
import { Dish } from './types';
import { RefreshCw, Calendar, Sparkles } from 'lucide-react';

function App() {
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [dailyMenu, setDailyMenu] = useState<DailyMenu | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('menuPreferences');
    return saved ? JSON.parse(saved) : defaultPreferences;
  });
  const [showSettings, setShowSettings] = useState(false);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [history, setHistory] = useState<DailyMenu[]>(() => {
    const saved = localStorage.getItem('menuHistory');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const menu = generateDailyMenu(currentDate, preferences);
    setDailyMenu(menu);
  }, [currentDate, preferences]);

  useEffect(() => {
    localStorage.setItem('menuPreferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleRefreshMenu = () => {
    const menu = generateDailyMenu(currentDate, preferences);
    setDailyMenu(menu);
  };

  const handleRefreshDish = (mealType: MealType, dishIndex: number) => {
    if (!dailyMenu) return;
    const newMenu = refreshDish(dailyMenu, mealType, dishIndex, preferences);
    setDailyMenu(newMenu);
  };

  const handleDateChange = (days: number) => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + days);
    setCurrentDate(date.toISOString().split('T')[0]);
  };

  const handleToggleFavorite = (dishId: string) => {
    setFavorites(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleConfirmMenu = () => {
    if (!dailyMenu) return;
    const existingIndex = history.findIndex(h => h.date === dailyMenu.date);
    if (existingIndex >= 0) {
      const newHistory = [...history];
      newHistory[existingIndex] = dailyMenu;
      setHistory(newHistory);
    } else {
      setHistory([...history, dailyMenu]);
    }
    localStorage.setItem('menuHistory', JSON.stringify([...history, dailyMenu]));
  };

  const nutritionScore = dailyMenu ? calculateNutritionScore(dailyMenu.totalNutrition) : 0;
  const nutritionAnalysis = dailyMenu ? getNutritionAnalysis(dailyMenu.totalNutrition) : [];

  return (
    <div className="app">
      <Header onSettingsClick={() => setShowSettings(true)} />
      
      <main className="main-content">
        <section className="date-section">
          <button className="date-nav-btn" onClick={() => handleDateChange(-1)}>
            ← 前一天
          </button>
          <div className="date-display">
            <Calendar size={20} />
            <span>{formatDate(currentDate)}</span>
          </div>
          <button className="date-nav-btn" onClick={() => handleDateChange(1)}>
            后一天 →
          </button>
        </section>

        <section className="action-section">
          <button className="refresh-btn" onClick={handleRefreshMenu}>
            <RefreshCw size={18} />
            <span>重新生成菜单</span>
          </button>
          <button className="confirm-btn" onClick={handleConfirmMenu}>
            <Sparkles size={18} />
            <span>确认今日菜单</span>
          </button>
        </section>

        {dailyMenu && (
          <>
            <div className="menu-grid">
              <DailyMenuCard
                title="早餐"
                mealType="breakfast"
                dishes={dailyMenu.breakfast}
                onRefreshDish={handleRefreshDish}
                onDishClick={setSelectedDish}
                onToggleFavorite={handleToggleFavorite}
                favorites={favorites}
                icon="🌅"
              />
              <DailyMenuCard
                title="午餐"
                mealType="lunch"
                dishes={dailyMenu.lunch}
                onRefreshDish={handleRefreshDish}
                onDishClick={setSelectedDish}
                onToggleFavorite={handleToggleFavorite}
                favorites={favorites}
                icon="☀️"
              />
              <DailyMenuCard
                title="晚餐"
                mealType="dinner"
                dishes={dailyMenu.dinner}
                onRefreshDish={handleRefreshDish}
                onDishClick={setSelectedDish}
                onToggleFavorite={handleToggleFavorite}
                favorites={favorites}
                icon="🌙"
              />
            </div>

            <NutritionPanel
              nutrition={dailyMenu.totalNutrition}
              score={nutritionScore}
              analysis={nutritionAnalysis}
            />
          </>
        )}
      </main>

      {showSettings && (
        <SettingsModal
          preferences={preferences}
          onClose={() => setShowSettings(false)}
          onSave={setPreferences}
        />
      )}

      {selectedDish && (
        <DishDetailModal
          dish={selectedDish}
          isFavorite={favorites.includes(selectedDish.id)}
          onClose={() => setSelectedDish(null)}
          onToggleFavorite={() => handleToggleFavorite(selectedDish.id)}
        />
      )}
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${date.getMonth() + 1}月${date.getDate()}日 ${weekdays[date.getDay()]}`;
}

export default App;
