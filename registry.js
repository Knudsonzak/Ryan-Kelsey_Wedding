const cards = [...document.querySelectorAll(".registry-card[data-gift]")];
const statusMessage = document.querySelector(".registry-status");

function show(card, claimed) {
  card.querySelector("input").checked = claimed;
  card.classList.toggle("is-claimed", claimed);
}

async function request(options) {
  const response = await fetch("/api/gifts", { cache: "no-store", ...options });
  if (!response.ok) throw new Error(`Gift list request failed: ${response.status}`);
  return response.json();
}

async function refresh() {
  try {
    const claimed = await request();
    cards.forEach((card) => {
      show(card, claimed.includes(card.dataset.gift));
      card.querySelector("input").disabled = false;
    });
    statusMessage.textContent = "";
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "We couldn't load which gifts are taken. Please refresh and try again.";
  }
}

cards.forEach((card) => {
  const checkbox = card.querySelector("input");
  checkbox.addEventListener("change", async () => {
    const claimed = checkbox.checked;
    if (!claimed && !window.confirm("Mark this gift as still available?")) {
      checkbox.checked = true;
      return;
    }

    checkbox.disabled = true;
    try {
      await request({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: card.dataset.gift, claimed })
      });
      show(card, claimed);
      statusMessage.textContent = "";
    } catch (error) {
      console.error(error);
      show(card, !claimed);
      statusMessage.textContent = "That didn't save. Please try again.";
    }
    checkbox.disabled = false;
  });
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refresh();
});

refresh();
