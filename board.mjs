export const statuses = ['todo', 'doing', 'done'];
export function createTask(tasks, title, id) {
  if (typeof title !== 'string' || !title.trim() || title.trim().length > 120) throw new Error('Title must contain 1–120 characters.');
  return [...tasks, { id, title: title.trim(), status: 'todo' }];
}
export function moveTask(tasks, id, status) {
  if (!statuses.includes(status)) throw new Error('Invalid status.');
  return tasks.map(task => task.id === id ? { ...task, status } : task);
}
export function deleteTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
