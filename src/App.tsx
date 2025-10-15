import { useEffect, useState } from 'react';
import { Header } from './components/UI/Header';
import { Terminal } from './components/Terminal/Terminal';
import { RepoViewer } from './components/RepoViewer/RepoViewer';
import { LessonPanel } from './components/Lessons/LessonPanel';
import { useUserStore } from './stores/userStore';
import { useRepoStore } from './stores/repoStore';
import { useTerminalStore } from './stores/terminalStore';

type RightPanelView = 'repo' | 'lessons';

function App() {
  const [rightPanelView, setRightPanelView] = useState<RightPanelView>('repo');
  const { loadUser } = useUserStore();
  const { loadRepositories } = useRepoStore();
  const { loadHistory } = useTerminalStore();

  useEffect(() => {
    // Load persisted data on mount
    const initializeApp = async () => {
      await loadUser();
      await loadRepositories();
      await loadHistory();
    };

    initializeApp();
  }, [loadUser, loadRepositories, loadHistory]);

  return (
    <div className="h-screen flex flex-col bg-gray-900">
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane - Terminal */}
        <div className="w-1/2 border-r border-gray-700">
          <Terminal />
        </div>

        {/* Right Pane - Repo Viewer or Lessons */}
        <div className="w-1/2 flex flex-col">
          {/* Right Pane Tabs */}
          <div className="bg-gray-800 border-b border-gray-700 flex">
            <button
              onClick={() => setRightPanelView('repo')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                rightPanelView === 'repo'
                  ? 'text-white border-blue-500 bg-gray-900'
                  : 'text-gray-400 border-transparent hover:text-white hover:bg-gray-750'
              }`}
            >
              📁 Repository Viewer
            </button>
            <button
              onClick={() => setRightPanelView('lessons')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                rightPanelView === 'lessons'
                  ? 'text-white border-blue-500 bg-gray-900'
                  : 'text-gray-400 border-transparent hover:text-white hover:bg-gray-750'
              }`}
            >
              📚 Practice Lessons
            </button>
          </div>

          {/* Right Pane Content */}
          <div className="flex-1 overflow-hidden">
            {rightPanelView === 'repo' ? <RepoViewer /> : <LessonPanel />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

