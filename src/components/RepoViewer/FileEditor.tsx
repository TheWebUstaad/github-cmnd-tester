import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { GitFile } from '../../types';
import { useRepoStore } from '../../stores/repoStore';

interface FileEditorProps {
  file: GitFile | null;
  onClose: () => void;
}

export function FileEditor({ file, onClose }: FileEditorProps) {
  const [content, setContent] = useState('');
  const { updateFileContent } = useRepoStore();

  useEffect(() => {
    if (file) {
      setContent(file.content);
    }
  }, [file]);

  const handleSave = () => {
    if (file) {
      updateFileContent(file.path, content);
    }
  };

  if (!file) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        <div className="text-center">
          <p className="text-4xl mb-2">📝</p>
          <p>Select a file to edit</p>
        </div>
      </div>
    );
  }

  const getLanguage = (path: string) => {
    const ext = path.split('.').pop()?.toLowerCase();
    const langMap: Record<string, string> = {
      'js': 'javascript',
      'jsx': 'javascript',
      'ts': 'typescript',
      'tsx': 'typescript',
      'py': 'python',
      'java': 'java',
      'cpp': 'cpp',
      'c': 'c',
      'cs': 'csharp',
      'go': 'go',
      'rs': 'rust',
      'rb': 'ruby',
      'php': 'php',
      'html': 'html',
      'css': 'css',
      'json': 'json',
      'md': 'markdown',
      'txt': 'plaintext',
    };
    return langMap[ext || ''] || 'plaintext';
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Editor Header */}
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white font-medium">{file.path}</span>
          <span className="text-xs px-2 py-0.5 rounded bg-gray-700 text-gray-300 capitalize">
            {file.status}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="px-3 py-1 text-sm bg-green-600 hover:bg-green-700 text-white rounded"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={getLanguage(file.path)}
          value={content}
          onChange={(value) => setContent(value || '')}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      {/* Editor Footer */}
      <div className="bg-gray-800 px-4 py-1 text-xs text-gray-400 border-t border-gray-700">
        Language: {getLanguage(file.path)} | Lines: {content.split('\n').length} | Characters: {content.length}
      </div>
    </div>
  );
}

