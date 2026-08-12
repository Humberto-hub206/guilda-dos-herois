function HeroCard({ hero, onDeleteHero }) {

    return (
        <article className="hero-card">

            <h2>
                #{String(hero.id).padStart(3, "0")} - {hero.nome}
            </h2>

            <p className="hero-class">
                {hero.classe}
            </p>

            <div className="attributes">

                <div>
                    <strong>FOR</strong>
                    <span>{hero.forca}</span>
                </div>

                <div>
                    <strong>DES</strong>
                    <span>{hero.destreza}</span>
                </div>

                <div>
                    <strong>SAB</strong>
                    <span>{hero.sabedoria}</span>
                </div>

                <div>
                    <strong>RES</strong>
                    <span>{hero.resistencia}</span>
                </div>

            </div>

            <button
                className="delete-button"
                onClick={() => onDeleteHero(hero.id)}
            >
                Excluir
            </button>

        </article>
    );
}

export default HeroCard;