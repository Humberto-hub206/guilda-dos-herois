import { useState } from "react";

import { getRandomMonster } from "../services/monsterService";

import EventCard from "./EventCard";

function Exploration({ onMissionComplete }) {

    const [exploring, setExploring] = useState(false);
    const [event, setEvent] = useState(null);
    const [error, setError] = useState("");

    async function explore() {

        setExploring(true);
        setEvent(null);
        setError("");

        const eventRoll = Math.random();

        try {

            // 70% de chance de encontrar um monstro
            if (eventRoll < 0.7) {

                const monster = await getRandomMonster();

                setEvent({
                    type: "monster",
                    monster
                });

            } else {

                const gold = Math.floor(
                    Math.random() * 51
                ) + 25;

                setEvent({
                    type: "treasure",
                    gold
                });

                onMissionComplete({
                    gold
                });

            }

        } catch (error) {

            console.error(error);

            setError(
                "Não foi possível realizar a exploração."
            );

        } finally {

            setExploring(false);

        }
    }

    function closeEvent() {

        if (event?.type === "monster") {

            onMissionComplete({
                gold: 0
            });

        }

        setEvent(null);
    }

    return (
        <section className="exploration">

            <h2>🗺️ Exploração</h2>

            <p>
                Envie sua guilda para explorar o mundo.
            </p>

            <button
                className="explore-button"
                onClick={explore}
                disabled={exploring}
            >

                {exploring
                    ? "Explorando..."
                    : "⚔️ Explorar"
                }

            </button>

            {error && (

                <p className="error-message">
                    {error}
                </p>

            )}

            {event && (

                <div>

                    <EventCard event={event} />

                    <button
                        className="close-event-button"
                        onClick={closeEvent}
                    >
                        Voltar para Guilda
                    </button>

                </div>

            )}

        </section>
    );
}

export default Exploration;