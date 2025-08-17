import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import './Trailer.css';

const Trailer = () => {
    let params = useParams();
    let key = params.ytTrailerId;

    console.log(key);

    return (
        <div className="react-player-container">
            {(key != null) ? 
               <ReactPlayer
                    controls={true}
                    playing={true}
                    src={`https://www.youtube.com/watch?v=${key}`}
                    width="100%"
                    height="100%"
                    onError={() => {
                        alert("Sorry, this video cannot be played.");
                    }}
                /> 
                : null}
        </div>
    )
}

export default Trailer;