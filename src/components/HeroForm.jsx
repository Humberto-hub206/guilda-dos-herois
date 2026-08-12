import { useState } from "react";

function HeroForm({ onAddHero }) {

    const [nome, setNome] = useState("");
    const [classe, setClasse] = useState("Guerreiro");

    const [forca, setForca] = useState(10);
    const [destreza, setDestreza] = useState(10);
    const [sabedoria, setSabedoria] = useState(10);
    const [resistencia, setResistencia] = useState(10);

    function handleSubmit(event) {

        event.preventDefault();

        if (!nome.trim()) {
            alert("Digite o nome do herói.");
            return;
        }

        const novoHeroi = {
            nome,
            classe,
            forca,
            destreza,
            sabedoria,
            resistencia
        };

        onAddHero(novoHeroi);

        setNome("");
        setClasse("Guerreiro");
        setForca(10);
        setDestreza(10);
        setSabedoria(10);
        setResistencia(10);
    }

    return (
        <form className="hero-form" onSubmit={handleSubmit}>

            <h2>⚔️ Criar Herói</h2>

            <label>
                Nome
            </label>

            <input
                type="text"
                placeholder="Ex: Arthur"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
            />

            <label>
                Classe
            </label>

            <select
                value={classe}
                onChange={(event) => setClasse(event.target.value)}
            >
                <option>Guerreiro</option>
                <option>Mago</option>
                <option>Arqueiro</option>
                <option>Ladino</option>
            </select>

            <label>
                Força
            </label>

            <input
                type="number"
                value={forca}
                onChange={(event) => setForca(Number(event.target.value))}
            />

            <label>
                Destreza
            </label>

            <input
                type="number"
                value={destreza}
                onChange={(event) => setDestreza(Number(event.target.value))}
            />

            <label>
                Sabedoria
            </label>

            <input
                type="number"
                value={sabedoria}
                onChange={(event) => setSabedoria(Number(event.target.value))}
            />

            <label>
                Resistência
            </label>

            <input
                type="number"
                value={resistencia}
                onChange={(event) => setResistencia(Number(event.target.value))}
            />

            <button type="submit">
                Adicionar Herói
            </button>

        </form>
    );
}

export default HeroForm;