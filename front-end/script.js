const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
const API_URL = isLocal ? "http://localhost:8181/v1/pokedex" : "https://pokedex-backend-mv96.onrender.com/v1/pokedex";

// Dados cadastrados por visitantes nunca devem ser interpretados como HTML.
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function safeImageUrl(value) {
    try {
        const url = new URL(value);
        return ['https:', 'http:'].includes(url.protocol) ? escapeHTML(url.href) : "";
    } catch {
        return "";
    }
}

//Lista os pokemons
async function carregarPokemon() {
    const status = document.getElementById("container-pokemon");
    status.textContent = "Carregando Pokémons... O servidor pode demorar na primeira visita.";
    try {
        const resposta = await fetch(`${API_URL}/listar`);

        if (!resposta.ok) {
            throw new Error(`Erro no servidor: ${resposta.status}`);
        }

        const pokemons = await resposta.json();

        console.log("Pokémons carregados:", pokemons);

        const container = document.getElementById("container-pokemon");
        container.replaceChildren();

        pokemons.forEach(pokemon => {

            const card = document.createElement("div");

            card.innerHTML = `
                <p class="pokemon-id">#${String(pokemon.id).padStart(2, "0")}</p>

                <img src="${safeImageUrl(pokemon.imagemUrl)}" alt="${escapeHTML(pokemon.nome)}">

                <h2>${escapeHTML(pokemon.nome)}</h2>

                <div class="pokemon-tipos">
                    <span>${escapeHTML(pokemon.tipo1)}</span>
                    ${pokemon.tipo2 ? `<span> / ${escapeHTML(pokemon.tipo2)}</span>` : ""}
                </div>
            
            `;

            container.appendChild(card);
        });

    } catch (erro) {
        console.error("Erro ao buscar pokémons na linha do fetch:", erro);
        status.textContent = "Não foi possível carregar os Pokémons. Tente recarregar a página.";
    }
}

carregarPokemon();


//Cadastra um novo pokémon
const formulario = document.getElementById("pokemon-form");

formulario.addEventListener("submit", async (event) => {

    event.preventDefault();

    const pokemon = {

        nome: document.getElementById("nome").value,

        tipo1: document.getElementById("tipo1").value,

        tipo2: document.getElementById("tipo2").value,

        hp: Number(document.getElementById("hp").value),

        ataque: Number(document.getElementById("ataque").value),

        defesa: Number(document.getElementById("defesa").value),

        velocidade: Number(document.getElementById("velocidade").value),

        imagemUrl: document.getElementById("imagem_url").value
    }

    try {
        const resposta = await fetch(
            `${API_URL}/cadastrar`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(pokemon)
            }
        );

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar Pokémon");
        }

        const pokemonCadastrado = await resposta.json();

        console.log("Pokémon cadastrado: " + pokemonCadastrado);

        alert("Pokémon cadastrado com sucesso!");

        formulario.reset();
        await carregarPokemon();
    } catch (erro) {
        console.error("Erro: ", erro);

        alert("Não foi possível cadastrar o Pokémon.")
    }
});

//Busca um pokémon pelo seu ID
const botaoBuscar = document.getElementById("buscar-pokemon");

botaoBuscar.addEventListener("click", async () => {

    const id = document.getElementById("id").value;

    if (!id) {
        alert("Digite um ID.");
        return;
    }

    try {

        const resposta = await fetch(`${API_URL}/${id}`);

        if (!resposta.ok) {
            throw new Error(
                `Pokémon não encontrado. Status: ${resposta.status}`
            );
        }

        const pokemon = await resposta.json();

        console.log("Pokémon encontrado:", pokemon);

        const container = document.getElementById("pokemon-buscado");

        container.innerHTML = `

            <div class="pokemon-detalhes">

                <p class="pokemon-id">
                    #${String(pokemon.id).padStart(3, "0")}
                </p>

                <img
                    src="${safeImageUrl(pokemon.imagemUrl)}"
                    alt="${escapeHTML(pokemon.nome)}"
                >

                <h2>${escapeHTML(pokemon.nome)}</h2>

                <p>
                    <strong>Tipo 1:</strong>
                    ${escapeHTML(pokemon.tipo1)}
                </p>

                ${
                    pokemon.tipo2
                        ? `
                            <p>
                                <strong>Tipo 2:</strong>
                                ${escapeHTML(pokemon.tipo2)}
                            </p>
                        `
                        : ""
                }

                <p>
                    <strong>HP:</strong>
                    ${escapeHTML(pokemon.hp)}
                </p>

                <p>
                    <strong>Ataque:</strong>
                    ${escapeHTML(pokemon.ataque)}
                </p>

                <p>
                    <strong>Defesa:</strong>
                    ${escapeHTML(pokemon.defesa)}
                </p>

                <p>
                    <strong>Velocidade:</strong>
                    ${escapeHTML(pokemon.velocidade)}
                </p>

                <button
                    class="btn-deletar"
                    onclick="deletarPokemon(${Number(pokemon.id)})"
                >
                    Deletar Pokémon
                </button>

            </div>

        `;

    } catch (erro) {

        console.error(
            "Erro ao buscar o Pokémon:",
            erro
        );

        document.getElementById("pokemon-buscado").innerHTML = `
            <p class="erro">
                Pokémon não encontrado.
            </p>
        `;
    }
});


//Atualiza o pokémon pelo ID
const formularioUpdate = document.getElementById("pokemon-update-form");

formularioUpdate.addEventListener("submit", async (event) => {

    event.preventDefault();

    const id = document.getElementById("update-id").value;

    if (!id) {
        alert("Digite o ID do pokémon");
        return;
    }

    const pokemon = {

        nome: document.getElementById("update-nome").value,

        tipo1: document.getElementById("update-tipo1").value,

        tipo2: document.getElementById("update-tipo2").value,

        hp: Number(document.getElementById("update-hp").value),

        ataque: Number(document.getElementById("update-ataque").value),

        defesa: Number(document.getElementById("update-defesa").value),

        velocidade: Number(
            document.getElementById("update-velocidade").value
        ),

        imagemUrl: document.getElementById("update-imagem_url").value
    };

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(pokemon)
        });

        if (!resposta.ok) {
            throw new Error(`Erro ao atualizar o pokémon: ${resposta.status}`);
        }

        const pokemonAtualizado = await resposta.json();

        console.log("Pokémon atualizado", pokemonAtualizado);

        alert("Pokémon atualizado com sucesso!");

        formularioUpdate.reset();
        await carregarPokemon();

    } catch (erro) {

        console.error("Erro ao atulizar o Pokémon: ", erro);

        alert("Não foi possível atualizar o Pokémon");
    }
});


//Deleta o pokémon
async function deletarPokemon(id){

    const confirmar = confirm(
        "Tem certeza que deseja excluir esse Pokémon?"
    );

    if(!confirmar){
        return;
    }

    try {

        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if(!resposta.ok){
            throw new Error(`Erro ao deletar ${resposta.status}`);
        }

        alert("Pokémon deletado com sucesso!");

        document.getElementById("pokemon-buscado").innerHTML = "";

        document.getElementById("id").value = "";

        document.getElementById(
            "container-pokemon"
        ).innerHTML = "";

        carregarPokemon();
    } catch (erro) {
        document.getElementById(
            "container-pokemon"
        ).innerHTML = "";

        carregarPokemon();
    }
}