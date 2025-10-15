import { GitCommit, GitBranch } from '../../types';

interface CommitGraphProps {
  commits: GitCommit[];
  branches: GitBranch[];
  currentBranch: string;
}

export function CommitGraph({ commits, branches, currentBranch }: CommitGraphProps) {
  const getBranchForCommit = (commitHash: string): string[] => {
    return branches
      .filter(b => b.commitHash === commitHash)
      .map(b => b.name);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  // Build commit chain for current branch
  const currentBranchObj = branches.find(b => b.name === currentBranch);
  const commitChain: GitCommit[] = [];
  
  if (currentBranchObj?.commitHash) {
    let currentHash: string | undefined = currentBranchObj.commitHash;
    while (currentHash) {
      const commit = commits.find(c => c.hash === currentHash);
      if (!commit) break;
      commitChain.push(commit);
      currentHash = commit.parent;
    }
  }

  if (commitChain.length === 0) {
    return (
      <div className="p-4 text-gray-500 text-sm">
        <p>No commits yet</p>
        <p className="mt-2 text-xs">Make your first commit with:</p>
        <p className="mt-1 text-xs font-mono bg-gray-800 p-2 rounded">
          git add .<br />
          git commit -m "Initial commit"
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="text-xs font-semibold text-gray-400 mb-3">COMMIT HISTORY</div>
      <div className="space-y-3">
        {commitChain.map((commit, index) => {
          const branchNames = getBranchForCommit(commit.hash);
          
          return (
            <div key={commit.hash} className="relative">
              {/* Commit line */}
              {index < commitChain.length - 1 && (
                <div className="absolute left-2 top-8 bottom-0 w-0.5 bg-blue-500/30"></div>
              )}
              
              {/* Commit node */}
              <div className="flex gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-gray-900"></div>
                </div>
                
                <div className="flex-1 bg-gray-800 rounded-lg p-3 hover:bg-gray-750 transition-colors">
                  {/* Commit header */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm mb-1">
                        {commit.message}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-gray-400">
                          {commit.author.name}
                        </span>
                        <span className="text-xs text-gray-600">•</span>
                        <span className="text-xs text-gray-400">
                          {formatDate(commit.timestamp)}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-blue-400 bg-blue-900/30 px-2 py-0.5 rounded">
                      {commit.hash.substring(0, 7)}
                    </span>
                  </div>

                  {/* Branch tags */}
                  {branchNames.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {branchNames.map(branch => (
                        <span
                          key={branch}
                          className={`text-xs px-2 py-0.5 rounded ${
                            branch === currentBranch
                              ? 'bg-green-900/30 text-green-400'
                              : 'bg-gray-700 text-gray-300'
                          }`}
                        >
                          🌿 {branch}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Changes summary */}
                  {commit.changes.length > 0 && (
                    <div className="text-xs text-gray-400 mt-2 pt-2 border-t border-gray-700">
                      <span className="text-green-400">+{commit.changes.filter(c => c.type === 'added').length}</span>
                      {' '}
                      <span className="text-yellow-400">{commit.changes.filter(c => c.type === 'modified').length > 0 ? `~${commit.changes.filter(c => c.type === 'modified').length}` : ''}</span>
                      {' '}
                      <span className="text-red-400">{commit.changes.filter(c => c.type === 'deleted').length > 0 ? `-${commit.changes.filter(c => c.type === 'deleted').length}` : ''}</span>
                      {' '}
                      {commit.changes.length} file{commit.changes.length !== 1 ? 's' : ''} changed
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

