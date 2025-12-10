import React from 'react'
import { Toaster } from "react-hot-toast";
import { Route,Routes } from 'react-router-dom';
import NotFound from './pages/NotFound';
import { Home } from './pages/Home';
const App = () => {
  return (
  <div className="min-h-screen flex flex-col bg-slate-950">
      <Toaster position="top-center" />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
       <Route path="/"  element={<Home/>} />
       <Route path='*' element={<NotFound/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App