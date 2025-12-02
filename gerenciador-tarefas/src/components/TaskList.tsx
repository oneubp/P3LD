import React from 'react';
import { useTaskContext, type Task } from '../TaskContext';

interface TaskListProps {
  tasks: Task[];
  categoryId: number;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, categoryId }) => {
  const { toggleTask, deleteTask } = useTaskContext();

  if (tasks.length === 0) return null;

  return (
    <ul style={styles.list}>
      {tasks.map((task) => (
        <li key={task.id} style={styles.listItem}>
          <label style={styles.checkboxLabel}>
            <input 
              type="checkbox" 
              checked={task.completed} 
              onChange={() => toggleTask(categoryId, task.id)} 
              style={styles.checkbox}
            />
            <span style={task.completed ? styles.textCompleted : styles.text}>
              {task.text}
            </span>
          </label>
          
          <button 
            onClick={() => deleteTask(categoryId, task.id)}
            style={styles.deleteIcon}
            title="Excluir Tarefa"
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
};

const styles = {
  list: {
    listStyle: 'none',
    padding: 0,
    marginTop: '10px',
  } as React.CSSProperties,
  listItem: {
    marginBottom: '8px',
    display: 'flex',
    justifyContent: 'space-between', 
    alignItems: 'center',
  } as React.CSSProperties,
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    flex: 1,
  } as React.CSSProperties,
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  } as React.CSSProperties,
  text: {
    fontSize: '16px',
    color: '#000',
  } as React.CSSProperties,
  textCompleted: {
    fontSize: '16px',
    color: '#888',
    textDecoration: 'line-through',
  } as React.CSSProperties,
  deleteIcon: {
    background: 'none',
    border: 'none',
    color: '#999',
    fontSize: '20px',
    lineHeight: '1',
    cursor: 'pointer',
    padding: '0 5px',
    marginLeft: '10px',
  } as React.CSSProperties,
};

export default TaskList;