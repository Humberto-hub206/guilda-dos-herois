function HeroCard({ hero, onDeleteHero }){

    return(

        <article>

            <h2>

                #{String(hero.id).padStart(3,"0")} - {hero.nome}

            </h2>

            <p>

                Classe: {hero.classe}

            </p>

            <p>

                Força: {hero.forca}

            </p>

            <p>

                Destreza: {hero.destreza}

            </p>

            <p>

                Sabedoria: {hero.sabedoria}

            </p>

            <p>

                Resistência: {hero.resistencia}

            </p>

            <button
                onClick={()=>onDeleteHero(hero.id)}
            >

                Excluir

            </button>

        </article>

    );

}

export default HeroCard;