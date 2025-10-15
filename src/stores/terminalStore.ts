import { create } from 'zustand';
import { TerminalOutput } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { persistence } from '../utils/persistence';

interface TerminalState {
  outputs: TerminalOutput[];
  history: string[];
  historyIndex: number;
  
  addOutput: (output: Omit<TerminalOutput, 'id' | 'timestamp'>) => void;
  clearOutputs: () => void;
  addToHistory: (command: string) => void;
  getPreviousCommand: () => string | null;
  getNextCommand: () => string | null;
  resetHistoryIndex: () => void;
  loadHistory: () => Promise<void>;
}

export const useTerminalStore = create<TerminalState>((set, get) => ({
  outputs: [],
  history: [],
  historyIndex: -1,

  addOutput: (output) => {
    const newOutput: TerminalOutput = {
      ...output,
      id: uuidv4(),
      timestamp: Date.now()
    };
    set(state => ({ outputs: [...state.outputs, newOutput] }));
  },

  clearOutputs: () => {
    set({ outputs: [] });
  },

  addToHistory: async (command: string) => {
    if (!command.trim()) return;
    
    const { history } = get();
    const updatedHistory = [...history, command];
    set({ history: updatedHistory, historyIndex: updatedHistory.length });
    await persistence.saveTerminalHistory(updatedHistory);
  },

  getPreviousCommand: () => {
    const { history, historyIndex } = get();
    if (history.length === 0) return null;
    
    const newIndex = historyIndex > 0 ? historyIndex - 1 : 0;
    set({ historyIndex: newIndex });
    return history[newIndex] || null;
  },

  getNextCommand: () => {
    const { history, historyIndex } = get();
    if (history.length === 0) return null;
    
    const newIndex = historyIndex < history.length - 1 ? historyIndex + 1 : history.length;
    set({ historyIndex: newIndex });
    return newIndex < history.length ? history[newIndex] : '';
  },

  resetHistoryIndex: () => {
    const { history } = get();
    set({ historyIndex: history.length });
  },

  loadHistory: async () => {
    const history = await persistence.loadTerminalHistory();
    set({ history, historyIndex: history.length });
  }
}));

