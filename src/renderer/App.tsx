import { useState } from 'react';
import { Icons } from './components/Icons';
import { MinistryDashboard } from './views/MinistryDashboard';
import { MinistryHub } from './modules/ministry/MinistryHub';
import { SchoolMap } from './views/SchoolMap';
import { TeacherCensus } from './views/TeacherCensus';
import { StudentStats } from './views/StudentStats';
import { GradesVerification } from './views/GradesVerification';
import { ComplaintsModule } from './views/ComplaintsModule';

// Extended Role for navigation purposes (Internal UI state)
enum ViewState {
  ADMIN = 'ADMIN',
  MAP = 'MAP',
  STUDENTS = 'STUDENTS',
  TEACHERS = 'TEACHERS',
  GRADES = 'GRADES',
  COMPLAINTS = 'COMPLAINTS'
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.ADMIN);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.ADMIN:
        return <MinistryHub />;
      case ViewState.MAP:
        return <SchoolMap />;
      case ViewState.STUDENTS:
        return <StudentStats />;
      case ViewState.TEACHERS:
        return <TeacherCensus />;
      case ViewState.GRADES:
        return <GradesVerification />;
      case ViewState.COMPLAINTS:
        return <ComplaintsModule />;
      default:
        return <MinistryDashboard />;
    }
  };

  const NavItem = ({ view, label, icon: Icon }: { view: ViewState, label: string, icon: any }) => (
    <button
      onClick={() => { setCurrentView(view); setMobileMenuOpen(false); }}
      className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg transition-all duration-200 ${currentView === view
        ? 'bg-guinea-green/10 text-guinea-green font-semibold'
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
        }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-guinea-green' : 'text-slate-400'}`} />
      <span>{label}</span>
      {currentView === view && <Icons.ChevronRight className="w-4 h-4 ml-auto" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-20">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-guinea-green via-white to-guinea-red border border-gray-200 flex items-center justify-center text-slate-800 font-bold text-xs shadow-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-4 h-full bg-guinea-blue opacity-30 transform -skew-x-12 -ml-2"></div>
              EDU
            </div>
            <div>
              <h1 className="font-bold text-slate-800 leading-tight">Edu.K Central</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">Ministerio Educación</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 uppercase px-4 mb-2 mt-4">Panel de Control</div>
          <NavItem view={ViewState.ADMIN} label="Resumen Nacional" icon={Icons.Dashboard} />

          <div className="text-xs font-semibold text-slate-400 uppercase px-4 mb-2 mt-8">Gestión y Supervisión</div>
          <NavItem view={ViewState.MAP} label="Centros Escolares" icon={Icons.Map} />
          <NavItem view={ViewState.STUDENTS} label="Alumnado" icon={Icons.Users} />
          <NavItem view={ViewState.TEACHERS} label="Docentes" icon={Icons.School} />
          <NavItem view={ViewState.GRADES} label="Calificaciones" icon={Icons.Report} />
          <NavItem view={ViewState.COMPLAINTS} label="Buzón de Quejas y Sugerencias" icon={Icons.Alert} />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-slate-50 rounded-lg p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
              <Icons.Lock className="w-4 h-4 text-slate-500" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-slate-700 truncate">Admin Central</p>
              <p className="text-xs text-slate-400 truncate">Ministerio</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-guinea-green via-white to-guinea-red border border-gray-100"></div>
            <span className="font-bold text-slate-800">Edu.K Central</span>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
            <Icons.Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-white z-40 p-4 pt-20">
            <nav className="space-y-2">
              <NavItem view={ViewState.ADMIN} label="Resumen Nacional" icon={Icons.Dashboard} />
              <NavItem view={ViewState.MAP} label="Centros Escolares" icon={Icons.Map} />
              <NavItem view={ViewState.STUDENTS} label="Alumnado" icon={Icons.Users} />
              <NavItem view={ViewState.TEACHERS} label="Docentes" icon={Icons.School} />
              <NavItem view={ViewState.GRADES} label="Calificaciones" icon={Icons.Report} />
              <NavItem view={ViewState.COMPLAINTS} label="Buzón de Quejas y Sugerencias" icon={Icons.Alert} />
            </nav>
          </div>
        )}

        {/* Dynamic View Content */}
        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full flex-1">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
