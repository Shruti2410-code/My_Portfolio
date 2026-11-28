import { useCallback, useState } from 'react';

// Ordered IDE editor definitions. File names and folders are generic UI labels;
// personal content lives in src/data/.
export const TAB_DEFS = [
  { id: 'about', title: 'AboutMe.java', shortTitle: 'About', folder: 'src', ext: 'java', icon: 'java' },
  { id: 'projects', title: 'Projects.md', shortTitle: 'Projects', folder: 'workspace', ext: 'md', icon: 'folder' },
  { id: 'skills', title: 'Skills.java', shortTitle: 'Skills', folder: 'src', ext: 'java', icon: 'bolt' },
  { id: 'contests', title: 'Contests.json', shortTitle: 'Contests', folder: 'stats', ext: 'json', icon: 'trophy' },
  { id: 'contact', title: 'Contact.java', shortTitle: 'Contact', folder: 'src', ext: 'java', icon: 'mail' },
];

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
      if (index === -1) return prev;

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
