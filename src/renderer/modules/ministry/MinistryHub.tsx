import { useState } from 'react';
import { MinistryDashboard } from '../../views/MinistryDashboard';
import { SchoolMap } from '../../views/SchoolMap';
import { TeachersManagement } from './TeachersManagement';
import { StudentsManagement } from './StudentsManagement';
import { StaffManagement } from './StaffManagement';
import { ReportsModule } from './ReportsModule';

export const MinistryHub: React.FC = () => {
  const [active] = useState<string>('dashboard');

  const renderActive = () => {
    switch (active) {
      case 'dashboard':
        return <MinistryDashboard />;
      case 'centers':
        return <SchoolMap />;
      case 'teachers':
        return <TeachersManagement />;
      case 'students':
        return <StudentsManagement />;
      case 'staff':
        return <StaffManagement />;
      case 'reports':
        return <ReportsModule />;
      default:
        return <MinistryDashboard />;
    }
  };

  return (
    <div className="space-y-4">
      <div>{renderActive()}</div>
    </div>
  );
};

export default MinistryHub;
