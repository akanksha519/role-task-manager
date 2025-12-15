const USERS_KEY = 'users';
const TASKS_KEY = 'tasks';

export const initStorage = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([
        { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
        { id: 2, username: 'user1', password: 'user123', role: 'user' },
        { id: 3, username: 'user2', password: 'user123', role: 'user' }
      ])
    );
  }

  if (!localStorage.getItem(TASKS_KEY)) {
    localStorage.setItem(TASKS_KEY, JSON.stringify([]));
  }
};

export const getUsers = () =>
  JSON.parse(localStorage.getItem(USERS_KEY));

export const getTasks = () =>
  JSON.parse(localStorage.getItem(TASKS_KEY));

export const saveTasks = (tasks) =>
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
