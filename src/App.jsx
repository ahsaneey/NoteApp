import React from 'react'
import { NotesProvider } from './Context/NotesContext'
import NotesApp from './Component/NotesApp'

function App() {
  return (
      <NotesProvider>
        <NotesApp />
      </NotesProvider>
  )
}

export default App