
export async function findPokemon(name){
const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
const response = await fetch(url);
    if(!response.ok){
        throw new Error('Cannot find the pokemon');
    }
 return response.json();
}
