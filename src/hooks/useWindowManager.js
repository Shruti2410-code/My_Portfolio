import { useCallback, useEffect, useMemo, useReducer } from 'react';

// Keep these in sync with --titlebar-h / --taskbar-h / sidebar widths in theme.css.
export const LAYOUT = {
  titlebarHeight: 32,
  taskbarHeight: 40,
  activityWidth: 48,
  explorerWidth: 180,
  mobileBreakpoint: 700,
  cascadeOffset: 32,
  originX: 80,
  originY: 60,
};

function viewport() {
  return { width: window.innerWidth, height: window.innerHeight };
}

// Windows live inside the desktop area, not the full viewport. On mobile they
// are full-screen via CSS, so the viewport size is used as a harmless fallback.
function desktopArea() {
  const vp = viewport();
  if (vp.width <= LAYOUT.mobileBreakpoint) {
    return { width: vp.width, height: vp.height, isMobile: true };
  }
  return {
    width: vp.width - LAYOUT.activityWidth - LAYOUT.explorerWidth,
    height: vp.height - LAYOUT.taskbarHeight,
    isMobile: false,
  };
}

function defaultSizeForDef(def) {
  const area = desktopArea();
  const share = def?.id === 'about' ? 0.9 : 0.8;
  const maxWidth = Math.max(0, area.width - 16);
  const maxHeight = Math.max(0, area.height - 16);
  const width = Math.min(maxWidth, Math.max(Math.min(640, maxWidth), Math.floor(area.width * share)));
  const height = Math.min(maxHeight, Math.max(Math.min(420, maxHeight), Math.floor(area.height * share)));
  return { width, height };
}

function clampSize(width, height) {
  const area = desktopArea();
  const maxWidth = Math.max(0, area.width - 16);
  const maxHeight = Math.max(0, area.height - 16);
  return {
    width: Math.min(Math.max(0, width), maxWidth),
    height: Math.min(Math.max(0, height), maxHeight),
  };
}

// Keeps the whole window inside the desktop area (initial placement, resize,
// un-maximize).
function clampRect(rect) {
  const size = clampSize(rect.width, rect.height);
  const area = desktopArea();
  return {
    ...size,
    x: Math.min(Math.max(0, rect.x), Math.max(0, area.width - size.width)),
    y: Math.min(Math.max(0, rect.y), Math.max(0, area.height - size.height)),
  };
}

// While dragging, only the title bar must stay fully reachable on screen.
function clampDrag(rect, x, y) {
  const area = desktopArea();
  return {
    x: Math.min(Math.max(0, x), Math.max(0, area.width - rect.width)),
    y: Math.min(Math.max(0, y), Math.max(0, area.height - LAYOUT.titlebarHeight)),
  };
}

export function createInitialState(defs, initiallyOpen = []) {
  const windows = {};
  for (const def of defs) {
    windows[def.id] = {
      id: def.id,
      open: false,
      minimized: false,
      maximized: false,
      rect: null,
      restoreRect: null,
      z: 0,
    };
  }

  let cascade = 0;
  let z = 0;
  for (const id of initiallyOpen) {
    const def = defs.find((item) => item.id === id);
    if (!def || windows[id].open) continue;
    const size = defaultSizeForDef(def);
    const offset = cascade * LAYOUT.cascadeOffset;
    windows[id] = {
      ...windows[id],
      open: true,
      rect: clampRect({ x: LAYOUT.originX + offset, y: LAYOUT.originY + offset, ...size }),
      z: ++z,
    };
    cascade += 1;
  }

  return { windows, cascade, z };
}

export function windowManagerReducer(state, action) {
  switch (action.type) {
    case 'open': {
      const win = state.windows[action.id];
      if (!win) return state;
      const z = state.z + 1;

      if (win.open) {
        return {
          ...state,
          z,
          windows: { ...state.windows, [action.id]: { ...win, minimized: false, z } },
        };
      }

      const def = action.def;
      if (!def) return state;

      const size = defaultSizeForDef(def);
      const offset = state.cascade * LAYOUT.cascadeOffset;
      const rect = clampRect({ x: LAYOUT.originX + offset, y: LAYOUT.originY + offset, ...size });

      return {
        ...state,
        z,
        cascade: state.cascade + 1,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            open: true,
            minimized: false,
            maximized: false,
            rect,
            restoreRect: null,
            z,
          },
        },
      };
    }

    case 'focus': {
      const win = state.windows[action.id];
      if (!win || !win.open) return state;
      if (!win.minimized && win.z === state.z) return state;
      const z = state.z + 1;
      return {
        ...state,
        z,
        windows: { ...state.windows, [action.id]: { ...win, minimized: false, z } },
      };
    }

    case 'minimize': {
      const win = state.windows[action.id];
      if (!win || !win.open || win.minimized) return state;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, minimized: true } },
      };
    }

    case 'maximize': {
      const win = state.windows[action.id];
      if (!win || !win.open) return state;
      const z = state.z + 1;

      if (win.maximized) {
        const rect = win.restoreRect ? clampRect(win.restoreRect) : win.rect;
        return {
          ...state,
          z,
          windows: {
            ...state.windows,
            [action.id]: { ...win, maximized: false, rect, restoreRect: null, z },
          },
        };
      }

      return {
        ...state,
        z,
        windows: {
          ...state.windows,
          [action.id]: {
            ...win,
            minimized: false,
            maximized: true,
            restoreRect: { ...win.rect },
            z,
          },
        },
      };
    }

    case 'close': {
      const win = state.windows[action.id];
      if (!win || !win.open) return state;
      return {
        ...state,
        windows: {
          ...state.windows,
          [action.id]: { ...win, open: false, minimized: false, maximized: false, restoreRect: null },
        },
      };
    }

    case 'move': {
      const win = state.windows[action.id];
      if (!win || !win.open || win.maximized) return state;
      const pos = clampDrag(win.rect, action.x, action.y);
      if (pos.x === win.rect.x && pos.y === win.rect.y) return state;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, rect: { ...win.rect, ...pos } } },
      };
    }

    case 'resize': {
      let changed = false;
      const windows = {};

      for (const id of Object.keys(state.windows)) {
        const win = state.windows[id];
        if (!win.open || win.maximized) {
          windows[id] = win;
          continue;
        }
        const rect = clampRect(win.rect);
        if (
          rect.x !== win.rect.x ||
          rect.y !== win.rect.y ||
          rect.width !== win.rect.width ||
          rect.height !== win.rect.height
        ) {
          changed = true;
          windows[id] = { ...win, rect };
        } else {
          windows[id] = win;
        }
      }

      return changed ? { ...state, windows } : state;
    }

    default:
      return state;
  }
}

export function useWindowManager(defs, initiallyOpen = []) {
  const [state, dispatch] = useReducer(windowManagerReducer, undefined, () =>
    createInitialState(defs, initiallyOpen),
  );
  const defsById = useMemo(() => new Map(defs.map((def) => [def.id, def])), [defs]);

  const openWindow = useCallback(
    (id) => dispatch({ type: 'open', id, def: defsById.get(id) }),
    [defsById],
  );
  const focusWindow = useCallback((id) => dispatch({ type: 'focus', id }), []);
  const minimizeWindow = useCallback((id) => dispatch({ type: 'minimize', id }), []);
  const maximizeWindow = useCallback((id) => dispatch({ type: 'maximize', id }), []);
  const closeWindow = useCallback((id) => dispatch({ type: 'close', id }), []);
  const moveWindow = useCallback((id, x, y) => dispatch({ type: 'move', id, x, y }), []);

  useEffect(() => {
    const handleResize = () => dispatch({ type: 'resize' });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeId = useMemo(() => {
    let top = null;
    for (const id of Object.keys(state.windows)) {
      const win = state.windows[id];
      if (!win.open || win.minimized) continue;
      if (!top || win.z > top.z) top = win;
    }
    return top ? top.id : null;
  }, [state.windows]);

  return {
    windows: state.windows,
    activeId,
    openWindow,
    focusWindow,
    minimizeWindow,
    maximizeWindow,
    closeWindow,
    moveWindow,
  };
}
