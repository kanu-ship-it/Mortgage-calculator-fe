
import { Bell } from 'lucide-react'; 

interface HeaderProps {
  title?: string;
  breadcrumb?: string;
  actionButton?: string;
  onActionClick?: () => void;
}

export default function Header({ title, breadcrumb, actionButton, onActionClick }: Readonly<HeaderProps>) {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <span>{breadcrumb || title}</span>
      </div>
      <div className="flex items-center space-x-4">
        {actionButton && (
          <button onClick={onActionClick} className="px-6 py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 transition">
            {actionButton}
          </button>
        )}
        <button className="p-2 hover:bg-gray-100 rounded-lg transition relative" title="Notifications">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  );
}