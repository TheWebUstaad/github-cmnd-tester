import { useState } from 'react';
import { useUserStore } from '../../stores/userStore';
import { useRepoStore } from '../../stores/repoStore';
import { ProfileModal } from './ProfileModal';
import { persistence } from '../../utils/persistence';

export function Header() {
  const { user } = useUserStore();
  const { repositories } = useRepoStore();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const handleExport = async () => {
    const data = await persistence.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `git-sandbox-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const text = await file.text();
        try {
          await persistence.importData(text);
          window.location.reload();
        } catch (error) {
          alert('Failed to import data. Please check the file format.');
        }
      }
    };
    input.click();
  };

  return (
    <>
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              🎓 Git Sandbox
            </h1>
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
              Interactive Learning Environment
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Stats */}
            <div className="text-sm bg-white/10 px-4 py-2 rounded-lg">
              <span className="opacity-80">Repositories: </span>
              <span className="font-semibold">{repositories.length}</span>
            </div>

            {/* Export/Import */}
            <div className="relative">
              <button
                onClick={() => setShowExportModal(!showExportModal)}
                className="text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
              >
                💾 Data
              </button>
              {showExportModal && (
                <div className="absolute right-0 mt-2 bg-gray-800 rounded-lg shadow-xl overflow-hidden z-10 min-w-[160px]">
                  <button
                    onClick={handleExport}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white text-sm"
                  >
                    📤 Export Data
                  </button>
                  <button
                    onClick={handleImport}
                    className="w-full text-left px-4 py-2 hover:bg-gray-700 text-white text-sm"
                  >
                    📥 Import Data
                  </button>
                </div>
              )}
            </div>

            {/* User Profile */}
            <button
              onClick={() => setShowProfileModal(true)}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
            >
              <span className="text-2xl">{user?.avatar || '👤'}</span>
              <div className="text-left">
                <div className="text-sm font-medium">{user?.name || 'Student'}</div>
                <div className="text-xs opacity-80">{user?.email || 'Set profile'}</div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {showProfileModal && (
        <ProfileModal onClose={() => setShowProfileModal(false)} />
      )}
    </>
  );
}

