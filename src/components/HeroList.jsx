import HeroCard from "./HeroCard";

function HeroList({ heroes, onDeleteHero }){

    return(

        <section>

            {

                heroes.map(hero => (

                    <HeroCard
                        key={hero.id}
                        hero={hero}
                        onDeleteHero={onDeleteHero}
                    />

                ))

            }

        </section>

    );

}

export default HeroList;