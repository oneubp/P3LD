import React from 'react';
import { TaskProvider } from './TaskContext';
import AddCategory from './components/AddCategory';
import CategoryList from './components/CategoryList';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div style={styles.pageBackground}>
        <div style={styles.container}>
          <h1 style={styles.title}>Gerenciador de Tarefas por Categoria</h1>
          
          <AddCategory />
          
          <div style={styles.divider} />
          
          <CategoryList />
        </div>
      </div>
    </TaskProvider>
  );
}

const styles = {
  pageBackground: {
    backgroundColor: '#fffdf9',
    minHeight: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '50px',
  } as React.CSSProperties,
  container: {
    width: '100%',
    maxWidth: '400px',
    padding: '20px',
  } as React.CSSProperties,
  title: {
    fontSize: '24px',
    fontWeight: '800',
    marginBottom: '30px',
    color: '#000',
  } as React.CSSProperties,
  divider: {
    height: '1px',
    backgroundColor: '#999',
    margin: '30px 0',
  } as React.CSSProperties,
};

export default App;