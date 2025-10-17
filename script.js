const audio = document.getElementById('attackSound');
const btn = document.getElementById('buscar');

btn.addEventListener('click', () => {
  audio.currentTime = 0;
  audio.play();
  buscar();
});

async function buscar() {
  const nome = document.getElementById("pokemon").value.toLowerCase();
  const img = document.getElementById("pokemon-img");
  const nomeLabel = document.getElementById("pokemon-name");
  const tipoLabel = document.getElementById("pokemon-type");
  const pesoLabel = document.getElementById("pokemon-weight");

  const resultado = document.getElementById("resultado");
  const cardContent = document.getElementById("card-content");
  const loading = document.getElementById("loading");

  if (!nome) return alert("Digite um nome!");

  resultado.classList.remove("hidden");
  loading.classList.remove("hidden");
  cardContent.classList.add("hidden");

  setTimeout(async () => {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
      if (!res.ok) throw new Error("Pokémon não encontrado");

      const data = await res.json();

      img.src = data.sprites.front_default;
      nomeLabel.textContent = data.name.toUpperCase();
      tipoLabel.textContent = data.types.map(t => t.type.name).join(", ");
      pesoLabel.textContent = data.weight / 10;

      loading.classList.add("hidden");
      resultado.classList.add("hidden");
      resultado.classList.remove("hidden");
      cardContent.classList.remove("hidden");
    } catch (error) {
      loading.classList.add("hidden");
      resultado.classList.add("hidden");
      alert("Pokémon não encontrado! Tente outro nome.");
    }
  }, 2000)
}
