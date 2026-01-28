
import Sidebar from './Sidebar';
import Header from './Header';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeMenu: string;
  pageTitle: string;
  breadcrumb: string;
  actionButton: string;
  onActionClick?: () => void;
}

export default function AdminLayout({ 
  children, 
  activeMenu, 
  pageTitle, 
  breadcrumb, 
  actionButton,
  onActionClick
}: Readonly<AdminLayoutProps>) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeMenu={activeMenu} />
      <div className="flex-1 overflow-auto flex flex-col">
        <Header 
          title={pageTitle} 
          breadcrumb={breadcrumb} 
          actionButton={actionButton}
          onActionClick={onActionClick}
        />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}