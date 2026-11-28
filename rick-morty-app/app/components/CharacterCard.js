export default function CharacterCard ({personagem}) {
     return (
        <article className="card">
            <h2> {personagem.name} </h2>
            <p> {personagem.species} </p>
            <p> {personagem.gender} </p>
            <p> {personagem.status} </p>
            <img src={personagem.image} alt={personagem.name} />
        </article> 
    );        
       
    
}