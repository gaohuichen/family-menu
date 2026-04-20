import { Nutrition } from '../types';
import { idealDailyNutrition } from '../utils/menuGenerator';
import { TrendingUp } from 'lucide-react';

interface NutritionPanelProps {
  nutrition: Nutrition;
  score: number;
  analysis: string[];
}

function NutritionPanel({ nutrition, score, analysis }: NutritionPanelProps) {
  const nutritionItems = [
    { label: '热量', value: nutrition.calories, unit: 'kcal', target: idealDailyNutrition.calories },
    { label: '蛋白质', value: nutrition.protein, unit: 'g', target: idealDailyNutrition.protein },
    { label: '碳水', value: nutrition.carbs, unit: 'g', target: idealDailyNutrition.carbs },
    { label: '脂肪', value: nutrition.fat, unit: 'g', target: idealDailyNutrition.fat },
    { label: '纤维', value: nutrition.fiber, unit: 'g', target: idealDailyNutrition.fiber },
  ];

  return (
    <div className="nutrition-panel">
      <div className="nutrition-header">
        <h2 className="nutrition-title">今日营养分析</h2>
        <div className="nutrition-score">
          <TrendingUp size={18} />
          <span>营养评分: {score}分</span>
        </div>
      </div>
      
      <div className="nutrition-grid">
        {nutritionItems.map((item) => {
          const percentage = Math.min((item.value / item.target) * 100, 120);
          return (
            <div key={item.label} className="nutrition-item">
              <div className="nutrition-value">
                {item.value}<span className="unit">{item.unit}</span>
              </div>
              <div className="nutrition-label">{item.label}</div>
              <div className="nutrition-bar">
                <div 
                  className="nutrition-bar-fill" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="nutrition-analysis">
        <h3 className="analysis-title">营养建议</h3>
        <ul className="analysis-list">
          {analysis.map((item, index) => (
            <li key={index} className="analysis-item">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default NutritionPanel;
