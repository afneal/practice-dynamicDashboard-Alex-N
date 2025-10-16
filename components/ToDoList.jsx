
function CompletionStatus ({taskName, completed}) {
    const statusText = completed ? "✅" : "❌";
    if (completed === true) {
    return (
        <li className="CompletionStatus">
            <p style={{color: "green"}}>{taskName}:{statusText}</p> 
        </li>
    )}else {
        return (
            <li className="CompletionStatus">
            <p style={{color: "red"}}>{taskName}:{statusText}</p> 
        </li>
        )
    }
}


function ToDoList () {

const tasks = [
    {taskName: "Feed the Cats",completed: true},
    {taskName: "Do the Dishes",completed: false},
    {taskName: "Fold the Laundry",completed: false}
];
let totalComplete = 0;
    let totalIncomplete = 0;
   for (let task of tasks) {
    if (task.completed) {
        totalComplete +=1;
    }else {
        totalIncomplete +=1;
    }
   }
    return (
    <div className = "ToDoList">
        <ul>
            
        {tasks.map((task, index)=> (<CompletionStatus key={index} taskName={task.taskName} completed={task.completed} />) )}
        </ul>
        
        Complete: {totalComplete},
        Incomplete: {totalIncomplete},
       
        
    </div>
)
    
   

}



export default ToDoList;
  



