import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import StatCard from "../components/StatCard";

import ProgressBar from "../components/ProgressBar";

import Quote from "../components/Quote";

import RecentActivity from "../components/RecentActivity";

import QuickActions from "../components/QuickActions";


function Dashboard(){


    return(


        <div className="layout">


            <Sidebar />


            <div className="content">


                <Navbar />


                <h1>
                    Student Productivity Dashboard 🚀
                </h1>


                <p>
                    Manage your tasks and improve productivity.
                </p>



                <div className="stats-container">


                    <StatCard
                        title="Total Tasks"
                        value="12"
                        icon="📝"
                    />


                    <StatCard
                        title="Completed"
                        value="8"
                        icon="✅"
                    />


                    <StatCard
                        title="Pending"
                        value="4"
                        icon="⏳"
                    />


                    <StatCard
                        title="Productivity"
                        value="85%"
                        icon="🔥"
                    />


                </div>



                <ProgressBar

                    completed={8}

                    total={12}

                />



                <div className="widget-grid">


                    <Quote />


                    <RecentActivity />


                    <QuickActions />


                </div>


            </div>


        </div>


    );

}


export default Dashboard;