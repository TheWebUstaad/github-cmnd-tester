import { GitFile } from '../../types';

interface FileTreeProps {
  files: GitFile[];
  onFileSelect: (file: GitFile) => void;
  selectedFile: GitFile | null;
}

export function FileTree({ files, onFileSelect, selectedFile }: FileTreeProps) {
  const getStatusIcon = (status: GitFile['status']) => {
    switch (status) {
      case 'untracked': return '❓';
      case 'modified': return '✏️';
      case 'staged': return '✅';
      case 'committed': return '📝';
      case 'deleted': return '❌';
      default: return '📄';
    }
  };

  const getStatusColor = (status: GitFile['status']) => {
    switch (status) {
      case 'untracked': return 'text-gray-400';
      case 'modified': return 'text-yellow-400';
      case 'staged': return 'text-green-400';
      case 'committed': return 'text-blue-400';
      case 'deleted': return 'text-red-400';
      default: return 'text-white';
    }
  };

  if (files.length === 0) {
    return (
      <div className="p-4 text-gray-500 text-sm">
        <p>No files in working tree</p>
        <p className="mt-2 text-xs">Use 'touch filename' to create a file</p>
      </div>
    );
  }

  return (
    <div className="p-2">
      <div className="text-xs font-semibold text-gray-400 mb-2 px-2">WORKING TREE</div>
      <div className="space-y-1">
        {files.map((file) => (
          <button
            key={file.path}
            onClick={() => onFileSelect(file)}
            className={`w-full text-left px-2 py-1.5 rounded text-sm flex items-center gap-2 hover:bg-gray-700 transition-colors ${
              selectedFile?.path === file.path ? 'bg-gray-700' : ''
            }`}
          >
            <span>{getStatusIcon(file.status)}</span>
            <span className={`flex-1 truncate ${getStatusColor(file.status)}`}>
              {file.path}
            </span>
            <span className="text-xs text-gray-500 capitalize">
              {file.status}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

