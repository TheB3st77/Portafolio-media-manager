const servers = [
  "AssaultMC",
  "Mineghoul",
  "KronixMC",
  "EskMC",
  "CyroMC",
  "Mineslime",
  "PandaMC",
  "NautilusMC",
  "Mineday",
  "Minesky",
  "HakariMC",
  "MineFly",
  "Marcraft",
  "CrunchMC",
  "MineGold",
  "CopperMC",
  "NightBox",
];

const serverGrid = document.getElementById("serverGrid");
const searchInput = document.getElementById("serverSearch");
const serverCount = document.getElementById("serverCount");
const emptyState = document.getElementById("emptyState");

function renderServers(query = "") {
  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  const filteredServers = servers.filter((server) =>
    server.toLocaleLowerCase("es").includes(normalizedQuery),
  );

  serverGrid.replaceChildren(
    ...filteredServers.map((server) => {
      const card = document.createElement("article");
      card.className = "server-card";

      const mark = document.createElement("span");
      mark.className = "server-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = server.slice(0, 2).toUpperCase();

      const info = document.createElement("span");
      info.className = "server-info";

      const name = document.createElement("strong");
      name.textContent = server;

      const role = document.createElement("span");
      role.textContent = "Media Manager";

      info.append(name, role);
      card.append(mark, info);
      return card;
    }),
  );

  serverCount.textContent = `Mostrando ${filteredServers.length} de ${servers.length} servidores`;
  emptyState.hidden = filteredServers.length > 0;
}

renderServers();

searchInput.addEventListener("input", (event) => {
  renderServers(event.currentTarget.value);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.getElementById("year").textContent = new Date().getFullYear();

const discordButton = document.getElementById("copyDiscord");
const copyStatus = document.getElementById("copyStatus");

discordButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("Ontopx777");
    copyStatus.textContent = "¡Usuario copiado! Nos vemos en Discord.";
  } catch {
    copyStatus.textContent = "No se pudo copiar. Búscame como Ontopx777.";
  }

  window.setTimeout(() => {
    copyStatus.textContent = "Pulsa para copiar mi usuario";
  }, 2500);
});
