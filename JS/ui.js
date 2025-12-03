

export function renderCards(data){
    const container = document.querySelector('.card-container');
    const card = document.createElement('div');
    card.classList.add('card');
    card.addEventListener('click',()=>{
        card.remove();
    });

    const img = document.createElement('img');
    img.src = `${data.sprites.front_default}`;
    img.alt = `${data.name}`;
    card.appendChild(img);

    const ul = document.createElement('ul');
    const pokemonStats = [
        `Type: ${data.name}`,
        `HP: ${data.stats[0].base_stat}`,
        `Attack: ${data.stats[1].base_stat}`,
        `Defense: ${data.stats[2].base_stat}`,
        `Speed: ${data.stats[3].base_stat}`,
    ];

    pokemonStats.forEach(pokemon=>{
        const li = document.createElement('li');
        li.textContent = pokemon;
        ul.appendChild(li);
        card.appendChild(ul);
    });
    container.appendChild(card);
}