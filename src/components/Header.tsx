import { Settings, Heart, ChefHat } from 'lucide-react';

interface HeaderProps {
  onSettingsClick: () => void;
}

function Header({ onSettingsClick }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <ChefHat size={32} />
          <h1>家庭菜单</h1>
        </div>
        <p className="tagline">每日营养美食推荐</p>
        <nav className="header-nav">
          <button className="nav-btn favorites-btn">
            <Heart size={20} />
            <span>收藏</span>
          </button>
          <button className="nav-btn settings-btn" onClick={onSettingsClick}>
            <Settings size={20} />
            <span>设置</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
