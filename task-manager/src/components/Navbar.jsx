import Greeting from "./Greeting";
import LiveClock from "./LiveClock";


function Navbar(){

    return(

        <div className="navbar">

            <div>

                <Greeting />

                <p>
                    Welcome to your productivity dashboard
                </p>

            </div>


            <div className="clock-section">

                <LiveClock />

            </div>


        </div>

    );

}


export default Navbar;