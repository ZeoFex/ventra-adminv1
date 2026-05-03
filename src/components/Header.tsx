import { Search, Bell, HelpCircle, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="h-16 px-6 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-md flex justify-between items-center sticky top-0 z-40 transition-colors duration-200">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
          <input
            className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-outline/50"
            placeholder="Search businesses, users, or transactions..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleTheme}
          className="p-2 rounded-lg hover:bg-surface-container-high transition-colors text-outline flex items-center justify-center"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors text-outline relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-surface"></span>
        </button>
        <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors text-outline">
          <HelpCircle className="w-5 h-5" />
        </button>
        <div className="h-8 w-px bg-outline-variant/30 mx-2"></div>
        <div className="hidden md:flex items-center gap-2">
          <span className="text-[10px] font-ui font-bold text-primary uppercase tracking-widest px-2 py-0.5 border border-primary/30 rounded">Node: US-EAST-1</span>
        </div>
      </div>
    </header>
  );
}

