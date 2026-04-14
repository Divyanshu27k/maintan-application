import { create } from 'zustand';

export interface WindowData {
  id: string;
  title: string;
  component: string; // The lazy loaded component name
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMaximized: boolean;
  isMinimized: boolean;
}

interface WindowManagerState {
  windows: WindowData[];
  activeWindowId: string | null;
  openWindow: (id: string, title: string, component: string, width?: number, height?: number) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, width: number, height: number) => void;
  restoreState: (state: Partial<WindowManagerState>) => void;
}

export const useWindowManager = create<WindowManagerState>((set, get) => ({
  windows: [],
  activeWindowId: null,

  openWindow: (id, title, component, width = 800, height = 600) => {
    const { windows } = get();
    const existing = windows.find((w) => w.id === id);

    if (existing) {
      if (existing.isMinimized) {
        get().restoreWindow(id);
      } else {
        get().focusWindow(id);
      }
      return;
    }

    const maxZ = windows.reduce((max, w) => Math.max(max, w.zIndex), 0);
    const newWindow: WindowData = {
      id,
      title,
      component,
      x: 100 + (windows.length * 30), // staggered spawn
      y: 100 + (windows.length * 30),
      width,
      height,
      zIndex: maxZ + 1,
      isMaximized: false,
      isMinimized: false,
    };

    set({
      windows: [...windows, newWindow],
      activeWindowId: id,
    });
  },

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    })),

  maximizeWindow: (id) => {
    get().focusWindow(id);
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: true, isMinimized: false } : w
      ),
    }));
  },

  restoreWindow: (id) => {
    get().focusWindow(id);
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: false, isMinimized: false } : w
      ),
    }));
  },

  focusWindow: (id) => {
    const { activeWindowId, windows } = get();
    if (activeWindowId === id) return;

    const maxZ = windows.reduce((max, w) => Math.max(max, w.zIndex), 0);
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, zIndex: maxZ + 1, isMinimized: false } : w
      ),
      activeWindowId: id,
    }));
  },

  updateWindowPosition: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, x, y } : w)),
    })),

  updateWindowSize: (id, width, height) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, width, height } : w)),
    })),

  restoreState: (savedState) => {
    if (savedState.windows) {
      set({
        windows: savedState.windows,
        activeWindowId: savedState.activeWindowId || null,
      });
    }
  },
}));
