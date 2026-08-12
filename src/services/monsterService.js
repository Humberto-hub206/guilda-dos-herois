const API_URL = "https://www.dnd5eapi.co/api/2014";

export async function getRandomMonster() {

    const response = await fetch(
        `${API_URL}/monsters`
    );

    if (!response.ok) {
        throw new Error("Não foi possível buscar os monstros.");
    }

    const data = await response.json();

    const randomIndex = Math.floor(
        Math.random() * data.results.length
    );

    const monsterIndex = data.results[randomIndex].index;

    const monsterResponse = await fetch(
        `${API_URL}/monsters/${monsterIndex}`
    );

    if (!monsterResponse.ok) {
        throw new Error("Não foi possível carregar o monstro.");
    }

    const monster = await monsterResponse.json();

    return monster;
}