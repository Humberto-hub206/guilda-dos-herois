function EventCard({ event }) {

    if (!event) {
        return null;
    }

    if (event.type === "monster") {

        return (
            <div className="event-card monster-event">

                <span className="event-icon">
                    👹
                </span>

                <h2>
                    Você encontrou um monstro!
                </h2>

                <h3>
                    {event.monster.name}
                </h3>

                <div className="monster-info">

                    <p>
                        ❤️ HP: {event.monster.hit_points}
                    </p>

                    <p>
                        🛡️ CA: {event.monster.armor_class?.[0]?.value ?? "?"}
                    </p>

                    <p>
                        👣 Tipo: {event.monster.type}
                    </p>

                </div>

                <p className="event-description">
                    Um inimigo apareceu no caminho da sua guilda.
                </p>

            </div>
        );
    }

    if (event.type === "treasure") {

        return (
            <div className="event-card treasure-event">

                <span className="event-icon">
                    💰
                </span>

                <h2>
                    Tesouro encontrado!
                </h2>

                <p>
                    Sua guilda encontrou um baú abandonado.
                </p>

                <strong>
                    +{event.gold} ouro
                </strong>

            </div>
        );
    }

    return null;
}

export default EventCard;