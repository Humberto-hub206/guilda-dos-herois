import HeroCard from "./HeroCard";

function HeroList({ heroes, onDeleteHero }) {

    return (
        <section className="hero-section">

            <h2>🏰 Sua Guilda</h2>

            {heroes.length === 0 ? (

                <p className="empty-message">
                    Sua guilda ainda não possui heróis.
                </p>

            ) : (

                <div className="hero-list">

                    {heroes.map((hero) => (

                        <HeroCard
                            key={hero.id}
                            hero={hero}
                            onDeleteHero={onDeleteHero}
                        />

                    ))}

                </div>

            )}

        </section>
    );
}

export default HeroList;