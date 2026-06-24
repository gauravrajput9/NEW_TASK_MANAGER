export const getCachedTaskById = (queryClient, taskId) => {
  if (!taskId) return null;

  const cachedQueries = queryClient.getQueriesData({ queryKey: ["tasks"] });

  for (const [, data] of cachedQueries) {
    const tasks = data?.status_tasks;
    if (!Array.isArray(tasks)) continue;

    const match = tasks.find((task) => task?._id === taskId);
    if (match) return match;
  }

  return null;
};
