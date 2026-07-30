function Greeting(){

    const hour = new Date().getHours();


    let message = "Good Evening";


    if(hour < 12){

        message = "Good Morning";

    }

    else if(hour < 18){

        message = "Good Afternoon";

    }


    return(

        <h2>

            {message}, Pranjal 👋

        </h2>

    );

}


export default Greeting;