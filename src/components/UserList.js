import { useDrop } from 'react-dnd';
import { getTasks, saveTasks } from '../utils/storage';

const UserCard = ({ user, onDrop }) => {
  const [, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (item) => {
      const updated = getTasks().map(t =>
        t.id === item.id ? { ...t, assigneeId: user.id } : t
      );
      saveTasks(updated);
      onDrop(); // 🔥 refresh task list
    }
  }));

  return (
    <div ref={drop} style={{ border: '2px dashed blue', padding: 10 }}>
      {user.username}
    </div>
  );
};


export default UserCard;
