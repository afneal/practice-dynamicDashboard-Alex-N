import Greeting from '../components/Greeting';
import ToDoList from '../components/ToDoList';
import ConditionalMessage from '../components/ConditionalMessage';
import CurrentDate from '../components/DateDisplay';
import React from 'react';
import './App.css'

function App() {
  
  
  return (
    <>
    <div>
    <CurrentDate/>
    <Greeting/>
    <ConditionalMessage/>
    <h2>My To-Do List</h2>
    <ToDoList/>
    </div>
    </>
    
  )
}



export default App;



