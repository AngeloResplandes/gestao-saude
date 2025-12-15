import { useState } from 'react';
import {
  MessageSquare,
  BookOpen,
  Users,
  LayoutDashboard,
  RefreshCw,
  Wrench,
  GraduationCap,
  Menu,
  CheckCircle
} from 'lucide-react';

// Layout Components
import { Sidebar, MobileMenu } from './components/layout';

// Page Modules
import {
  Dashboard,
  Schedules,
  ShiftExchange,
  AssetManagement,
  Communication,
  Occurrences,
  UserProfile,
  Learning
} from './modules';

// Types
import type { NavItem } from './types';

const App = () => {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'schedules', label: 'Escalas e RH', icon: Users },
    { id: 'swaps', label: 'Trocas', icon: RefreshCw },
    { id: 'assets', label: 'Ativos', icon: Wrench },
    { id: 'communication', label: 'Comunicação', icon: MessageSquare },
    { id: 'occurrences', label: 'Ocorrências', icon: BookOpen },
    { id: 'learning', label: 'Universidade', icon: GraduationCap },
  ];

  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard': return <Dashboard />;
      case 'schedules': return <Schedules />;
      case 'swaps': return <ShiftExchange />;
      case 'assets': return <AssetManagement />;
      case 'communication': return <Communication />;
      case 'occurrences': return <Occurrences />;
      case 'learning': return <Learning />;
      case 'profile': return <UserProfile />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">

      {/* Desktop Sidebar */}
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        navItems={navItems}
      />

      <main className="flex-1 flex flex-col overflow-hidden relative h-screen">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex justify-between items-center z-20">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <CheckCircle className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-slate-800">GSC Pro</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 bg-slate-100 rounded-lg text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          navItems={navItems}
        />

        {/* Main Content Area */}
        <div className="flex-1 overflow-auto bg-slate-50/50">
          <div className="max-w-[1600px] mx-auto p-4 md:p-8 lg:p-10 pb-20">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;