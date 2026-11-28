"use client";

import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";


export default function Home() {
  const [personagens, setPersonagens] = useState([]);
  const [busca, setBusca]= useState ("");
  
  useEffect(() => {
    
    const buscarPersonagens = async () => {
      const resposta = await fetch (`https://rickandmortyapi.com/api/character/?name=${busca}`);
      const dados = await resposta.json();
      setPersonagens(dados.results);
    };  
      
      buscarPersonagens();
  }, []);
     
    const buscarPorNome = async () => {
      const nome = encodeURIComponent(busca.trim());
      const resposta = await fetch (`https://rickandmortyapi.com/api/character/?name=${nome}`);
      
      if (!resposta.ok) {
        setPersonagens([]);
        return;
      }
      const dados = await resposta.json();
      setPersonagens(dados.results);
    
    };
  
  return (
    <main>
      <h1> Universo Rick and Morty</h1>
      <div className="busca">
        <input
          type="text"
          value={busca}
          onChange={(evento) => setBusca (evento.target.value)}
          placeholder="Digite um nome"
        />
        <button onClick={buscarPorNome}>Buscar </button>
      </div>
      
       <section className= "cards"> 
      {personagens.map ((personagem) => (
      <CharacterCard key ={personagem.id} personagem={personagem} />
      ))}
      </section >
   
   </main>
  );
}

