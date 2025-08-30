import React, { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, taskName: 'Buy groceries', isCompleted: false },
    { id: 2, taskName: 'Finish React project', isCompleted: false },
    { id: 3, taskName: 'Call mom', isCompleted: true }
  ]);

  const markTaskAsDone = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, isCompleted: true } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>Task Manager</h2>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          taskName={task.taskName}
          isCompleted={task.isCompleted}
          onMarkDone={() => markTaskAsDone(task.id)}
        />
      ))}
    </div>
  );
};

export default TaskList;