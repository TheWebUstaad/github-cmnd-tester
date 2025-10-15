import { useState } from 'react';
import { useRepoStore } from '../../stores/repoStore';
import { FileTree } from './FileTree';
import { FileEditor } from './FileEditor';
import { CommitGraph } from './CommitGraph';
import { GitFile } from '../../types';

type View = 'files' | 'commits' | 'editor';

export function RepoViewer() {
  const { activeRepo } = useRepoStore();
  const [currentView, setCurrentView] = useState<View>('files');
  const [selectedFile, setSelectedFile] = useState<GitFile | null>(null);

  const handleFileSelect = (file: GitFile) => {
    setSelectedFile(file);
    setCurrentView('editor');
  };

  const handleCloseEditor = () => {
    setSelectedFile(null);
    setCurrentView('files');
  };

  if (!activeRepo) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900 text-gray-500">
        <div className="text-center">
          <p className="text-6xl mb-4">🚀</p>
          <p className="text-xl mb-2">No Repository Active</p>
          <p className="text-sm">Initialize a repository with:</p>
          <p className="mt-2 font-mono bg-gray-800 px-4 py-2 rounded inline-block">
            git init my-repo
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Repo Header */}
      <div className="bg-gray-800 px-4 py-3 border-b border-gray-700">
        <h2 className="text-white font-semibold text-lg flex items-center gap-2">
          📁 {activeRepo.name}
        </h2>
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
          <span>Branch: <span className="text-green-400">{activeRepo.currentBranch}</span></span>
          <span>Commits: <span className="text-blue-400">{activeRepo.commits.length}</span></span>
          <span>Files: <span className="text-yellow-400">{activeRepo.workingTree.length}</span></span>
        </div>
      </div>

      {/* View Tabs */}
      <div className="bg-gray-800 border-b border-gray-700 flex">
        <button
          onClick={() => setCurrentView('files')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            currentView === 'files'
              ? 'text-white border-blue-500'
              : 'text-gray-400 border-transparent hover:text-white'
          }`}
        >
          📂 Files
        </button>
        <button
          onClick={() => setCurrentView('commits')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            currentView === 'commits'
              ? 'text-white border-blue-500'
              : 'text-gray-400 border-transparent hover:text-white'
          }`}
        >
          📊 Commits
        </button>
        {selectedFile && (
          <button
            onClick={() => setCurrentView('editor')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              currentView === 'editor'
                ? 'text-white border-blue-500'
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            ✏️ Editor
          </button>
        )}
      </div>

      {/* View Content */}
      <div className="flex-1 overflow-hidden">
        {currentView === 'files' && (
          <div className="h-full overflow-y-auto">
            <FileTree
              files={activeRepo.workingTree}
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
            />
          </div>
        )}

        {currentView === 'commits' && (
          <div className="h-full overflow-y-auto">
            <CommitGraph
              commits={activeRepo.commits}
              branches={activeRepo.branches}
              currentBranch={activeRepo.currentBranch}
            />
          </div>
        )}

        {currentView === 'editor' && (
          <FileEditor
            file={selectedFile}
            onClose={handleCloseEditor}
          />
        )}
      </div>
    </div>
  );
}

