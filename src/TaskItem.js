import React from 'react';

const TaskItem = ({ taskName, isCompleted, onMarkDone }) => {
  return (
    <div className="task-item">
      <span>{taskName}</span>
      <span>{isCompleted ? '✅' : '❌'}</span>
      {!isCompleted && (
        <button onClick={onMarkDone}>Mark as Done</button>
      )}
    </div>
  );
};

export default TaskItem;