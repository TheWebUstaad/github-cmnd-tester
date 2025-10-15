import { useState, useRef, useEffect } from 'react';
import { useRepoStore } from '../../stores/repoStore';
import { useUserStore } from '../../stores/userStore';
import { useTerminalStore } from '../../stores/terminalStore';
import { commandParser } from './parser';

export function Terminal() {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const outputEndRef = useRef<HTMLDivElement>(null);

  const { activeRepo, updateRepository, addRepository, setActiveRepo } = useRepoStore();
  const { user } = useUserStore();
  const { outputs, addOutput, clearOutputs, addToHistory, getPreviousCommand, getNextCommand, resetHistoryIndex } = useTerminalStore();

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [outputs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add command to output
    addOutput({
      command: input,
      output: '',
      type: 'command'
    });

    // Add to history
    addToHistory(input);

    // Parse and execute command
    if (user) {
      const result = commandParser.parse(input, activeRepo, user);

      // Handle special commands
      if (result.output === '__CLEAR__') {
        clearOutputs();
        setInput('');
        return;
      }

      // Add output
      if (result.output) {
        addOutput({
          command: '',
          output: result.output,
          type: result.type
        });
      }

      // Update repository state
      if (result.updatedRepo) {
        updateRepository(result.updatedRepo);
      }

      // Handle new repository creation
      if (result.newRepo) {
        addRepository(result.newRepo);
        setActiveRepo(result.newRepo.id);
      }
    }

    setInput('');
    resetHistoryIndex();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = getPreviousCommand();
      if (prev !== null) setInput(prev);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = getNextCommand();
      if (next !== null) setInput(next);
    }
  };

  return (
    <div className="flex flex-col h-full bg-terminal-bg text-terminal-text font-mono text-sm">
      {/* Terminal Header */}
      <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-gray-400">Git Terminal</span>
        </div>
        <button
          onClick={() => clearOutputs()}
          className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded hover:bg-gray-700"
        >
          Clear
        </button>
      </div>

      {/* Terminal Output */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {/* Welcome message */}
        {outputs.length === 0 && (
          <div className="text-terminal-success mb-4">
            <p>Welcome to Git Sandbox! 🎓</p>
            <p>Type 'help' to see available commands.</p>
            <p>Type 'git init my-repo' to start.</p>
          </div>
        )}

        {/* Command outputs */}
        {outputs.map((output) => (
          <div key={output.id}>
            {output.command && (
              <div className="flex items-start gap-2">
                <span className="text-terminal-prompt">$</span>
                <span className="text-white">{output.command}</span>
              </div>
            )}
            {output.output && (
              <div className={`whitespace-pre-wrap ml-4 ${
                output.type === 'error' ? 'text-terminal-error' :
                output.type === 'success' ? 'text-terminal-success' :
                'text-terminal-text'
              }`}>
                {output.output}
              </div>
            )}
          </div>
        ))}
        <div ref={outputEndRef} />
      </div>

      {/* Terminal Input */}
      <form onSubmit={handleSubmit} className="border-t border-gray-700 p-4">
        <div className="flex items-center gap-2">
          <span className="text-terminal-prompt">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-white"
            placeholder="Type a command..."
            autoFocus
          />
        </div>
      </form>

      {/* Status bar */}
      <div className="bg-gray-900 px-4 py-1 text-xs text-gray-400 border-t border-gray-800 flex items-center justify-between">
        <div>
          {activeRepo ? (
            <span>
              Repository: <span className="text-terminal-prompt">{activeRepo.name}</span>
              {' | '}
              Branch: <span className="text-terminal-prompt">{activeRepo.currentBranch}</span>
            </span>
          ) : (
            <span>No repository active</span>
          )}
        </div>
        <div>
          User: <span className="text-terminal-prompt">{user?.name || 'Not set'}</span>
        </div>
      </div>
    </div>
  );
}

