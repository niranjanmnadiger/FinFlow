// Top navigation bar with role switcher, theme toggle, and user profile display
import React, { useState } from 'react';
import { Sun, Moon, TrendingUp, ChevronDown, Menu, X } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { UserRole } from '@/types';

interface TopBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'insights', label: 'Insights' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeTab, onTabChange }) => {
  const { state, dispatch } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () =>
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) =>
    dispatch({ type: 'SET_ROLE', payload: e.target.value as UserRole });

  const handleTabChange = (tab: string) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/60">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-sm tracking-tight">
              FinFlow
            </span>
          </div>

          {/* Nav Tabs — hidden on mobile */}
          <nav className="hidden sm:flex items-center gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Role Switcher */}
            <div className="relative hidden xs:flex items-center">
              <select
                value={state.role}
                onChange={handleRoleChange}
                className="appearance-none bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg pl-3 pr-7 py-1.5 cursor-pointer focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="admin">Admin</option>
                <option value="viewer">Viewer</option>
              </select>
              <ChevronDown className="absolute right-2 w-3 h-3 text-slate-400 pointer-events-none" />
            </div>

            {/* Role indicator pill */}
            <span
              className={`hidden md:inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${
                state.role === 'admin'
                  ? 'bg-indigo-500/15 text-indigo-400'
                  : 'bg-slate-700 text-slate-400'
              }`}
            >
              {state.role === 'admin' ? 'Full Access' : 'Read Only'}
            </span>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-all"
              aria-label="Toggle theme"
            >
              {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="sm:hidden w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-800/60 bg-slate-950/95 backdrop-blur-xl">
          <div className="max-w-screen-2xl mx-auto px-4 py-3 space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
            {/* Role switcher in mobile menu */}
            <div className="pt-2 border-t border-slate-800 mt-2">
              <label className="text-xs text-slate-500 font-medium px-1 mb-1.5 block">Role</label>
              <div className="relative flex items-center">
                <select
                  value={state.role}
                  onChange={handleRoleChange}
                  className="w-full appearance-none bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg pl-3 pr-7 py-2 cursor-pointer focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="admin">Admin — Full Access</option>
                  <option value="viewer">Viewer — Read Only</option>
                </select>
                <ChevronDown className="absolute right-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
