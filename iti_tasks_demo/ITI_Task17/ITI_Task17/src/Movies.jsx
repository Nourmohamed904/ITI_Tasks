import { useState } from "react";
import Film from "./film"; 


const Movies = () => {
const [movieArr] = useState([
    { id: 1, name: "jj" },
    { id: 2, name: "rr" },
    { id: 3, name: "nn" },
    { id: 4, name: "ll" },
    { id: 5, name: "mm" },
]);

return (
    <div>
    <h2 style={{textAlign:"center"}}>Movies List</h2>
    {movieArr.map((u) => (
        <Film key={u.id} {...u} />
    ))}
    </div>
    
);
};

export default Movies;
