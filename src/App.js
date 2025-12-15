import { useContext, useEffect, useState } from 'react';
import { AuthContext } from './contexts/AuthContext';
import { initStorage, getUsers, getTasks } from './utils/storage';
import LoginForm from './components/LoginForm';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskList';
import UserCard from './components/UserList';
import UserDashboard from './components/UserDashboard';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

function App() {
  const { currentUser, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    initStorage();
    setTasks(getTasks());
  }, []);

  // reload tasks whenever localStorage changes
  const refreshTasks = () => {
    setTasks(getTasks());
  };

  if (!currentUser) return <LoginForm />;

  // ADMIN VIEW
  if (currentUser.role === 'admin') {
    return (
      <DndProvider backend={HTML5Backend}>
        <h2>Admin Dashboard</h2>
        <button onClick={logout}>Logout</button>

        {/* pass refresh function */}
        <TaskForm onTaskAdded={refreshTasks} />

        <h3>Tasks</h3>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} />
        ))}

        <h3>Users</h3>
        {getUsers()
          .filter(user => user.role === 'user')
          .map(user => (
            <UserCard
              key={user.id}
              user={user}
              onDrop={refreshTasks}
            />
          ))}
      </DndProvider>
    );
  }

  // USER VIEW
  return (
    <>
      <h2>User Dashboard</h2>
      <button onClick={logout}>Logout</button>
      <UserDashboard user={currentUser} />
    </>
  );
}

export default App;
