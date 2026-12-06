import { useCallback, useState } from 'react';
import { WORKSPACE_FILES } from '../data/workspace';

// Kept for existing imports; the ordered definitions now live in src/data/.
export const TAB_DEFS = WORKSPACE_FILES;

export function useWorkspaceTabs(initialOpen = ['about', 'projects'], initialActive = 'about') {
  const [state, setState] = useState(() => {
    const openIds = Array.isArray(initialOpen) ? [...initialOpen] : [];
    const activeId = openIds.includes(initialActive) ? initialActive : (openIds[0] ?? null);
    return { openIds, activeId };
  });

  const openTab = useCallback((id) => {
    if (!id) return;
    setState((prev) => ({
      openIds: prev.openIds.includes(id) ? prev.openIds : [...prev.openIds, id],
      activeId: id,
    }));
  }, []);

  const closeTab = useCallback((id) => {
    setState((prev) => {
      const index = prev.openIds.indexOf(id);
      // The workspace always keeps at least one file open.
      if (index === -1 || prev.openIds.length === 1) return prev;

      const openIds = prev.openIds.filter((tabId) => tabId !== id);
      let activeId = prev.activeId;

      if (activeId === id) {
        activeId = openIds[index - 1] ?? openIds[index] ?? null;
      }

      return { openIds, activeId };
    });
  }, []);

  const selectTab = useCallback((id) => {
    openTab(id);
  }, [openTab]);

  return {
    tabs: TAB_DEFS,
    openIds: state.openIds,
    activeId: state.activeId,
    openTab,
    closeTab,
    selectTab,
  };
}

export default useWorkspaceTabs;
