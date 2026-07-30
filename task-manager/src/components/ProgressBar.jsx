function ProgressBar({completed,total}){


    const percentage = Math.round(
        (completed / total) * 100
    );


    return(

        <div className="progress-box">


            <div className="progress-header">

                <h3>
                    Task Progress
                </h3>


                <span>
                    {percentage}%
                </span>


            </div>



            <div className="progress-container">


                <div

                    className="progress-fill"

                    style={{
                        width:`${percentage}%`
                    }}

                >

                </div>


            </div>


        </div>

    );

}


export default ProgressBar;