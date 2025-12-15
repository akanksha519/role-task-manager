import { getTasks, saveTasks } from '../utils/storage';

const UserDashboard = ({ user }) => {
  const tasks = getTasks().filter(t => t.assigneeId === user.id);

  const completeTask = (id) => {
    const updated = getTasks().map(t =>
      t.id === id ? { ...t, status: 'Completed' } : t
    );
    saveTasks(updated);
  };

  return (
    <>
      <h3>My Tasks</h3>
      {tasks.map(t => (
        <div key={t.id}>
          {t.title} - {t.status}
          {t.status !== 'Completed' &&
            <button onClick={() => completeTask(t.id)}>Complete</button>}
        </div>
      ))}
    </>
  );
};

export default UserDashboard;
