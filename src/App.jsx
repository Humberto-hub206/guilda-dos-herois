import { useState } from "react";

import Header from "./components/Header";
import HeroForm from "./components/HeroForm";
import HeroList from "./components/HeroList";

function App() {

    const [heroes, setHeroes] = useState([]);

    function addHero(hero){

        const id = heroes.length + 1;

        setHeroes([
            ...heroes,
            {
                id,
                ...hero
            }
        ]);

    }

    function deleteHero(id){

        setHeroes(
            heroes.filter(hero => hero.id !== id)
        );

    }

    return (

        <>

            <Header />

            <HeroForm
                onAddHero={addHero}
            />

            <HeroList
                heroes={heroes}
                onDeleteHero={deleteHero}
            />

        </>

    );

}

export default App;