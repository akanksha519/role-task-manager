import { useDrag } from 'react-dnd';

const TaskItem = ({ task }) => {
  const [, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id }
  }));

  return (
    <div ref={drag} style={{ border: '1px solid black', margin: 5, padding: 5 }}>
      {task.title}
    </div>
  );
};

export default TaskItem;
