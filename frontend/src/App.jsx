import { useState, useEffect, useRef, useCallback } from 'react'
import * as todoService from './services/todoService'
import TodoForm from './components/TodoForm/TodoForm'
import TodoList from './components/TodoList/TodoList'
import Notification from './components/Notification/Notification'
import useClickOutside from './hooks/useClickOutside'
import confetti from 'canvas-confetti'
import './index.css'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [notification, setNotification] = useState({ message: '', type: 'success' })

  const formRef = useRef(null)
  const handleCloseForm = useCallback(() => {
    setIsFormVisible(false)
  }, [])
  const handleClickOutside = useCallback(() => {
    if (isFormVisible) handleCloseForm()
  }, [isFormVisible, handleCloseForm])
  useClickOutside(formRef, handleClickOutside)

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type })
  }, [])

  const clearNotification = useCallback(() => {
    setNotification({ message: '', type: 'success' })
  }, [])

  const fetchTodos = useCallback(async () => {
    try {
      const data = await todoService.getTodos()
      setTodos(data)
    } catch (error) {
      console.error('Błąd podczas pobierania zadań:', error)
      showNotification('Nie udało się pobrać zadań.', 'error')
    } finally {
      setLoading(false)
    }
  }, [showNotification])

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  const handleAddTodo = async (todoData) => {
    try {
      await todoService.addTodo(todoData)
      setIsFormVisible(false)
      showNotification('Dodano nowe zadanie!')
      fetchTodos()
    } catch (error) {
      console.error('Błąd podczas dodawania:', error)
      showNotification('Nie udało się dodać zadania.', 'error')
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id)
      showNotification('Usunięto zadanie.')
      fetchTodos()
    } catch (error) {
      console.error('Błąd podczas usuwania:', error)
      showNotification('Nie udało się usunąć zadania.', 'error')
    }
  }

  const handleToggleTodo = async (id, completed) => {
    try {
      await todoService.updateTodo(id, { completed })
      if (completed) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#059669', '#34d399']
        })
        showNotification('Zadanie ukończone! 🎉')
      } else {
        showNotification('Wznowiono zadanie.')
      }
      fetchTodos()
    } catch (error) {
      console.error('Błąd podczas aktualizacji:', error)
      showNotification('Nie udało się zaktualizować zadania.', 'error')
    }
  }

  const activeTodos = todos.filter(t => !t.completed)
  const completedTodos = todos.filter(t => t.completed)

  return (
    <>
      <header className="app-header">
        <h1>Projekt ToDo</h1>
      </header>

      <div className="container">
        <section>
          <h2 className="section-title">Do zrobienia</h2>
          <TodoList
            todos={activeTodos}
            loading={loading}
            onDelete={handleDeleteTodo}
            onToggle={handleToggleTodo}
          />
        </section>

        {completedTodos.length > 0 && (
          <section className="completed-section">
            <h2 className="section-title completed-title">Ukończone</h2>
            <TodoList
              todos={completedTodos}
              loading={false}
              onDelete={handleDeleteTodo}
              onToggle={handleToggleTodo}
            />
          </section>
        )}
      </div>

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={clearNotification}
      />

      {isFormVisible && (
        <div className="form-overlay">
          <div ref={formRef}>
            <TodoForm
              onTodoAdded={handleAddTodo}
              onValidationError={(msg) => showNotification(msg, 'error')}
            />
          </div>
        </div>
      )}

      <button
        className={`fab ${isFormVisible ? 'open' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          setIsFormVisible(!isFormVisible)
        }}
      >
        +
      </button>
    </>
  )
}

export default App
