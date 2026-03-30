import { create } from 'zustand';
import { QueueState } from '../types';

interface QueueStore extends QueueState {
  joinQueue: () => void;
  updateQueueStatus: (position: number, estimatedWaitTime: number) => void;
  activateTurn: () => void;
  leaveQueue: () => void;
}

export const useQueueStore = create<QueueStore>((set) => ({
  inQueue: false,
  position: null,
  estimatedWaitTime: null,
  status: 'idle',

  joinQueue: () => set({
    inQueue: true,
    status: 'waiting',
    // Estes valores iniciais serão posteriormente substituídos pela resposta da API
    position: 0,
    estimatedWaitTime: 0,
  }),

  updateQueueStatus: (position, estimatedWaitTime) => set({
    position,
    estimatedWaitTime,
  }),

  activateTurn: () => set({
    status: 'turn_active',
    position: 0,
    estimatedWaitTime: 0,
  }),

  leaveQueue: () => set({
    inQueue: false,
    position: null,
    estimatedWaitTime: null,
    status: 'idle',
  }),
}));