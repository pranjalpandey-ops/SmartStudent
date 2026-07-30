import { useState } from "react";
 import {
    getTasks,
    saveTasks
}
from "../utils/taskStorage";


function Tasks(){


    const [task,setTask] = useState("");

    const [priority,setPriority] = useState("Medium");

    const [category,setCategory] = useState("Study");

    const [date,setDate] = useState("");

    const [search,setSearch] = useState("");

    const [filter,setFilter] = useState("All");


    const [tasks,setTasks] = useState(
    getTasks()
);



    function addTask(){


        if(task.trim()===""){
            return;
        }


        const newTask={

            id:Date.now(),

            title:task,

            priority,

            category,

            date,

            completed:false

        };


        const updatedTasks = [
    ...tasks,
    newTask
];


setTasks(updatedTasks);

saveTasks(updatedTasks);

        setTask("");

    }



    function deleteTask(id){


        const updatedTasks =
tasks.filter(
    item=>item.id!==id
);


setTasks(updatedTasks);

saveTasks(updatedTasks);

    }



    function toggleTask(id){


        const updatedTasks =
tasks.map(item=>

    item.id===id

    ?

    {
        ...item,
        completed:
        !item.completed
    }

    :

    item

);


setTasks(updatedTasks);

saveTasks(updatedTasks);


    }



    function editTask(id){


        const updated = prompt(
            "Edit task"
        );


        if(updated){


            setTasks(

                tasks.map(item=>

                    item.id===id

                    ?

                    {
                        ...item,
                        title:updated
                    }

                    :

                    item

                )

            );


        }


    }



    const filteredTasks = tasks.filter(item=>{


        const matchSearch =
        item.title
        .toLowerCase()
        .includes(
            search.toLowerCase()
        );


        const matchFilter =
        filter==="All"
        ||
        item.priority===filter;


        return matchSearch && matchFilter;


    });



    return(

        <div className="task-page">


            <h1>
                📝 Advanced Task Manager
            </h1>



            <div className="task-input">


                <input

                    placeholder="Enter task"

                    value={task}

                    onChange={
                        e=>setTask(e.target.value)
                    }

                />


                <button onClick={addTask}>
                    Add
                </button>


            </div>




            <div className="options">


                <select
                    value={priority}
                    onChange={
                        e=>setPriority(e.target.value)
                    }
                >

                    <option>
                        High
                    </option>

                    <option>
                        Medium
                    </option>

                    <option>
                        Low
                    </option>

                </select>



                <select

                    value={category}

                    onChange={
                        e=>setCategory(e.target.value)
                    }

                >

                    <option>
                        Study
                    </option>

                    <option>
                        Coding
                    </option>

                    <option>
                        Personal
                    </option>

                </select>




                <input

                    type="date"

                    value={date}

                    onChange={
                        e=>setDate(e.target.value)
                    }

                />


            </div>




            <div className="search-filter">


                <input

                    placeholder="Search tasks..."

                    value={search}

                    onChange={
                        e=>setSearch(e.target.value)
                    }

                />


                <select

                    value={filter}

                    onChange={
                        e=>setFilter(e.target.value)
                    }

                >

                    <option>
                        All
                    </option>

                    <option>
                        High
                    </option>

                    <option>
                        Medium
                    </option>

                    <option>
                        Low
                    </option>


                </select>


            </div>





            {
                filteredTasks.map(item=>(


                    <div 
                        className="task-card"
                        key={item.id}
                    >


                        <div>


                            <h3 className={
                                item.completed
                                ?
                                "completed"
                                :
                                ""
                            }>

                                {item.title}

                            </h3>


                            <p>
                                Priority: {item.priority}
                            </p>


                            <p>
                                Category: {item.category}
                            </p>


                            <p>
                                Due: {item.date || "No date"}
                            </p>


                        </div>




                        <div>


                            <button
                                onClick={()=>
                                    toggleTask(item.id)
                                }
                            >

                                Done

                            </button>



                            <button
                                onClick={()=>
                                    editTask(item.id)
                                }
                            >

                                Edit

                            </button>




                            <button
                                onClick={()=>
                                    deleteTask(item.id)
                                }
                            >

                                Delete

                            </button>



                        </div>


                    </div>


                ))

            }


        </div>

    );

}


export default Tasks;