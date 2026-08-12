import { useEffect, useState } from "react";

import Header from "./components/Header";
import HeroForm from "./components/HeroForm";
import HeroList from "./components/HeroList";
import GuildStatus from "./components/GuildStatus";
import Exploration from "./components/Exploration";

function App() {

    const [heroes, setHeroes] = useState(() => {

        const savedHeroes = localStorage.getItem("heroes");

        return savedHeroes
            ? JSON.parse(savedHeroes)
            : [];

    });

    const [guildData, setGuildData] = useState(() => {

        const savedGuild = localStorage.getItem("guildData");

        return savedGuild
            ? JSON.parse(savedGuild)
            : {
                gold: 100,
                missions: 0,
                inventory: []
            };

    });

    useEffect(() => {

        localStorage.setItem(
            "heroes",
            JSON.stringify(heroes)
        );

    }, [heroes]);

    useEffect(() => {

        localStorage.setItem(
            "guildData",
            JSON.stringify(guildData)
        );

    }, [guildData]);

    function addHero(hero) {

        const nextId =
            heroes.length > 0
                ? Math.max(...heroes.map(hero => hero.id)) + 1
                : 1;

        const newHero = {
            id: nextId,
            ...hero
        };

        setHeroes([
            ...heroes,
            newHero
        ]);
    }

    function deleteHero(id) {

        setHeroes(
            heroes.filter(hero => hero.id !== id)
        );

    }

    function completeMission(reward) {

        setGuildData(prevGuild => ({

            ...prevGuild,

            gold:
                prevGuild.gold + reward.gold,

            missions:
                prevGuild.missions + 1

        }));

    }

    return (

        <main>

            <Header />

            <GuildStatus
                guildData={guildData}
            />

            <HeroForm
                onAddHero={addHero}
            />

            <HeroList
                heroes={heroes}
                onDeleteHero={deleteHero}
            />

            <Exploration
                onMissionComplete={completeMission}
            />

        </main>
    );
}

export default App;