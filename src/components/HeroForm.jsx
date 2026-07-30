import { useState } from "react";

function HeroForm({ onAddHero }){

    const [nome,setNome] = useState("");
    const [classe,setClasse] = useState("Guerreiro");

    const [forca,setForca] = useState(10);
    const [destreza,setDestreza] = useState(10);
    const [sabedoria,setSabedoria] = useState(10);
    const [resistencia,setResistencia] = useState(10);

    function handleSubmit(e){

        e.preventDefault();

        onAddHero({

            nome,
            classe,
            forca,
            destreza,
            sabedoria,
            resistencia

        });

        setNome("");
        setClasse("Guerreiro");

        setForca(10);
        setDestreza(10);
        setSabedoria(10);
        setResistencia(10);

    }

    return(

        <form onSubmit={handleSubmit}>

            <input
                placeholder="Nome"
                value={nome}
                onChange={(e)=>setNome(e.target.value)}
            />

            <select
                value={classe}
                onChange={(e)=>setClasse(e.target.value)}
            >

                <option>Guerreiro</option>
                <option>Mago</option>
                <option>Arqueiro</option>
                <option>Ladino</option>

            </select>

            <input
                type="number"
                value={forca}
                onChange={(e)=>setForca(Number(e.target.value))}
            />

            <input
                type="number"
                value={destreza}
                onChange={(e)=>setDestreza(Number(e.target.value))}
            />

            <input
                type="number"
                value={sabedoria}
                onChange={(e)=>setSabedoria(Number(e.target.value))}
            />

            <input
                type="number"
                value={resistencia}
                onChange={(e)=>setResistencia(Number(e.target.value))}
            />

            <button>

                Adicionar Herói

            </button>

        </form>

    );

}

export default HeroForm;