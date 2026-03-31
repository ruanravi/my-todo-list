import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [filtroAtual, setFiltroAtual] = useState('todas')   // todas, pendentes, concluidas

 
  useEffect(() => {
    const salvas = localStorage.getItem('tarefas')
    if (salvas) {
      setTarefas(JSON.parse(salvas))
    }
  }, [])

 
  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
  }, [tarefas])

  const adicionarTarefa = () => {
    if (inputValue.trim() === '') return

    const novaTarefa = {
      id: Date.now(),
      texto: inputValue.trim(),
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])
    setInputValue('')
  }

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(t => 
      t.id === id ? { ...t, concluida: !t.concluida } : t
    ))
  }

  const removerTarefa = (id) => {
    setTarefas(tarefas.filter(t => t.id !== id))
  }

  const limparConcluidas = () => {
    if (confirm("Remover todas as tarefas concluídas?")) {
      setTarefas(tarefas.filter(t => !t.concluida))
    }
  }

  const tarefasFiltradas = tarefas.filter(tarefa => {
    if (filtroAtual === 'pendentes') return !tarefa.concluida
    if (filtroAtual === 'concluidas') return tarefa.concluida
    return true 
  })

  const pendentes = tarefas.filter(t => !t.concluida).length

  return (
    <div className="app">
      <h1>My To-Do List</h1>

      <div className="add-task">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="O que você precisa fazer hoje?"
          onKeyDown={(e) => e.key === 'Enter' && adicionarTarefa()}
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <div className="status">
        <span>
          {pendentes === 0 
            ? "Parabéns! Todas as tarefas concluídas 🎉" 
            : `${pendentes} tarefa${pendentes !== 1 ? 's' : ''} pendente${pendentes !== 1 ? 's' : ''}`}
        </span>
        <button onClick={limparConcluidas} className="btn-limpar">
          Limpar concluídas
        </button>
      </div>

      {}
      <div className="filters">
        <button 
          className={filtroAtual === 'todas' ? 'active' : ''}
          onClick={() => setFiltroAtual('todas')}
        >
          Todas
        </button>
        <button 
          className={filtroAtual === 'pendentes' ? 'active' : ''}
          onClick={() => setFiltroAtual('pendentes')}
        >
          Pendentes
        </button>
        <button 
          className={filtroAtual === 'concluidas' ? 'active' : ''}
          onClick={() => setFiltroAtual('concluidas')}
        >
          Concluídas
        </button>
      </div>

      <ul className="task-list">
        {tarefasFiltradas.length === 0 ? (
          <p className="no-tasks">Nenhuma tarefa encontrada</p>
        ) : (
          tarefasFiltradas.map(tarefa => (
            <li key={tarefa.id} className={tarefa.concluida ? 'concluida' : ''}>
              <input 
                type="checkbox" 
                checked={tarefa.concluida}
                onChange={() => toggleTarefa(tarefa.id)}
              />
              <span>{tarefa.texto}</span>
              <button 
                className="btn-remover"
                onClick={() => removerTarefa(tarefa.id)}
              >
                X
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export default App