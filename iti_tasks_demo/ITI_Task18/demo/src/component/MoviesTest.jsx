import React, {Component} from "react";
import axios from "axios";
import Film from "./Film";

class Movies extends Component{
    constructor(props){
        super(props);
        this.state={
            movieArr:[]
        };
    }

    componentDidMount(){
        axios.get(
            "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=9813ce01a72ca1bd2ae25f091898b1c7"
        )
        .then((response)=>{

            this.setState({movieArr:response.data.results});
    });
}
render(){
    return(
        <>
        <div>
    <h2 style={{textAlign:"center"}}>Movies List</h2>
    {this.state.movieArr.map((u) => (
        <Film key={u.id} id={u.id} title={u.title} />
    ))}
    </div>
        </>
    );
}
}
export default Movies;

