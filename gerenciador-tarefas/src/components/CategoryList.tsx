import React from 'react';
import { useTaskContext } from '../TaskContext';
import AddTask from './AddTask';
import TaskList from './TaskList';

const CategoryList: React.FC = () => {
  const { categories, deleteCategory } = useTaskContext(); 

  return (
    <div style={styles.listContainer}>
      {categories.map((category, index) => (
        <div key={category.id}>
          <div style={styles.headerRow}>
            <h3 style={styles.categoryTitle}>{category.name}</h3>
            <button 
              onClick={() => deleteCategory(category.id)} 
              style={styles.deleteButton}
              title="Excluir Categoria"
            >
              Excluir
            </button>
          </div>
          
          <AddTask categoryId={category.id} />
          
          <TaskList tasks={category.tasks} categoryId={category.id} />
          
          {index < categories.length - 1 && <hr style={styles.divider} />}
        </div>
      ))}
    </div>
  );
};

const styles = {
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  } as React.CSSProperties,
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
  } as React.CSSProperties,
  categoryTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    margin: 0,
    color: '#000',
  } as React.CSSProperties,
  deleteButton: {
    background: 'transparent',
    border: 'none',
    color: '#ff4d4d',
    fontSize: '14px',
    cursor: 'pointer',
    padding: '5px',
  } as React.CSSProperties,
  divider: {
    border: 'none',
    borderTop: '1px solid #999',
    marginTop: '30px',
  } as React.CSSProperties,
};

export default CategoryList;