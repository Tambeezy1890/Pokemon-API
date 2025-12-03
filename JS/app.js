import { findPokemon } from "./logic.js";
import { renderCards } from "./ui.js";
const search = document.getElementById('search');
search.addEventListener('click',(e)=>{
    getData();
});

 export async function getData(){
    try{
        const pokemon = document.getElementById('pokemon').value.toLowerCase().trim();
        console.log(`looking for ${pokemon}`);
        const data = await findPokemon(pokemon);
        renderCards(data);
    }catch(err){
        console.error(err);
    }
    
}
