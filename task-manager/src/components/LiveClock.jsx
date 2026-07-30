import { useEffect, useState } from "react";


function LiveClock(){


    const [time,setTime] = useState(new Date());



    useEffect(()=>{


        const timer = setInterval(()=>{

            setTime(new Date());

        },1000);



        return()=>clearInterval(timer);


    },[]);



    return(

        <div>

            <h3>

                {time.toLocaleTimeString()}

            </h3>


            <p>

                {time.toDateString()}

            </p>


        </div>

    );

}


export default LiveClock;