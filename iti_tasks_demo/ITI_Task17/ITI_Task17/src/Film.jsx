function Film({ id, name }) {
return (
    <div style={{background:"violet",width:400,margin:20,display:"flex",flexDirection:"column",justifyContent:"center"}}>
        <h3 style={{margin:0}}>Id:{id}</h3>
        <h3 style={{margin:0}}>Movie name:{name}</h3> 
    </div>
);
}

export default Film;
