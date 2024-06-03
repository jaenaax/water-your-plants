export const sortTabs = (tabs, activeTabs) => {
  return tabs.sort((a, b) => {
    const aIsActive = activeTabs.includes(a.id);
    const bIsActive = activeTabs.includes(b.id);

    if (aIsActive && !bIsActive) {
      return -1;
    }
    if (!aIsActive && bIsActive) {
      return 1;
    }
    return 0;
  });
};