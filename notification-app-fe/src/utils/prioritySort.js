const priorityMap = {
  Placement: 1,
  Result: 2,
  Event: 3,
};

export function prioritySort(notifications) {
  return [...notifications].sort((a, b) => {
    if (priorityMap[a.type] !== priorityMap[b.type]) {
      return priorityMap[a.type] - priorityMap[b.type];
    }

    return new Date(b.timestamp) - new Date(a.timestamp);
  });
}