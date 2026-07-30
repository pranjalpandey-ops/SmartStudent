import { Link } from "react-router-dom";


function Sidebar(){

    return(

        <div className="sidebar">

            <h2>
                🎓 Student Hub
            </h2>


            <Link to="/">
                🏠 Dashboard
            </Link>


            <Link to="/tasks">
                📝 Tasks
            </Link>


            <Link to="/notes">
                📚 Notes
            </Link>


            <Link to="/goals">
                🎯 Goals
            </Link>


            <Link to="/attendance">
                📅 Attendance
            </Link>


            <Link to="/analytics">
                📊 Analytics
            </Link>


            <Link to="/settings">
                ⚙ Settings
            </Link>


        </div>

    );

}


export default Sidebar;