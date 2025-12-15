import { useState } from 'react';
import { getUsers, getTasks, saveTasks } from '../utils/storage';
import { v4 as uuid } from 'uuid';

const TaskForm = ({ onTaskAdded }) => {
  const users = getUsers().filter(u => u.role === 'user');

  const [title, setTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState('');

  const addTask = () => {
    if (!title || !assigneeId) {
      alert('Please fill all fields');
      return;
    }

    const tasks = getTasks();
    tasks.push({
      id: uuid(),
      title,
      assigneeId: Number(assigneeId),
      status: 'Pending'
    });

    saveTasks(tasks);
    setTitle('');
    setAssigneeId('');
    onTaskAdded(); // 🔥 refresh Admin task list
  };

  return (
    <>
      <h3>Create Task</h3>

      <input
        value={title}
        placeholder="Task title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        value={assigneeId}
        onChange={(e) => setAssigneeId(e.target.value)}
      >
        <option value="">Select User</option>
        {users.map(user => (
          <option key={user.id} value={user.id}>
            {user.username}
          </option>
        ))}
      </select>

      <button onClick={addTask}>Add</button>
    </>
  );
};

export default TaskForm;
