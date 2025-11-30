import { useState } from 'react'
import './App.css'
import ListTodoComponent from './components/ListTodoComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import TodoComponents from './components/TodoComponents'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>
    <Routes>
      {/* //http://localhost:8080 */}
      <Route path='/' element = {<ListTodoComponent /> }></Route>
      {/* //http://localhost:8080/todos */}
      <Route path='todos' element = {<ListTodoComponent /> }></Route>
      {/* //http://localhost:8080/add-todo */}
      <Route path='/add-todo' element = {<TodoComponents /> } ></Route>
       {/* //http://localhost:8080/update-todo/1 */}
      <Route path='/update-todo/:id' element = {<TodoComponents /> } ></Route>
    </Routes>
    <FooterComponent/>
    </BrowserRouter>
    </>

  )
}

export default App
