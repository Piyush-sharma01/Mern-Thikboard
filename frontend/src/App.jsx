import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from './Pages/HomePage'
import CreatePage from './Pages/CreatePage'
import NoteDetailPage from './Pages/NoteDetailPage'
import toast from 'react-hot-toast'

function App() {
  return (
    <div data-theme="forest" className="relative min-h-screen w-full bg-base-200">
      <div
        className="fixed inset-0 -z-10 h-full w-full 
        [background:radial-gradient(125%_125%_at_50%_10%,var(--fallback-b1,oklch(var(--b1)))_60%,var(--fallback-p,oklch(var(--p)))_100%)]"
      ></div>
      <Routes>

        <Route path='/' element={<HomePage />}></Route>
        <Route path='/create' element={<CreatePage />}></Route>
        <Route path='/note/:id' element={<NoteDetailPage />}></Route>
      </Routes>
    </div>)
}

export default App
