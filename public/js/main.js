(() => {
  const positions = {
    three: [
      {
        id: "focus",
        label: "Position 1",
        title: "Where to Focus Your Energy",
        description: "What deserves steady, unhurried attention right now—without trying to solve everything at once.",
        prompt: "What one commitment or area of care feels most worthy of my steady presence this week?"
      },
      {
        id: "release",
        label: "Position 2",
        title: "What You Can Release",
        description: "A belief, obligation, or pressure that may be taking more energy than it gives back.",
        prompt: "What can I set down, soften, or stop carrying on my own?"
      },
      {
        id: "next-step",
        label: "Position 3",
        title: "One Steady Next Step",
        description: "A practical, self-directed action that supports you without requiring a perfect outcome.",
        prompt: "What is one small next step I can take at a pace that feels sustainable?"
      }
    ],
    horseshoe: [
      {
        id: "past",
        label: "Position 1",
        title: "Recent Past",
        description: "A past influence or pattern that still provides context for the question in front of you.",
        prompt: "What from the recent past is useful context, and what no longer needs to lead?"
      },
      {
        id: "present",
        label: "Position 2",
        title: "Present Situation",
        description: "The current conditions as you experience them, including what is already clear.",
        prompt: "What do I know to be true about this situation right now?"
      },
      {
        id: "hidden",
        label: "Position 3",
        title: "What Needs Attention",
        description: "A factor or feeling that may be easier to notice when you pause and look gently.",
        prompt: "What might I be overlooking because I have been moving too quickly?"
      },
      {
        id: "advice",
        label: "Position 4",
        title: "A Grounded Approach",
        description: "A supportive way to meet the situation while respecting your needs and limits.",
        prompt: "What approach would honor both my values and my capacity?"
      },
      {
        id: "outside",
        label: "Position 5",
        title: "External Influences",
        description: "People, circumstances, or practical realities around you—not a statement about anyone else's private thoughts.",
        prompt: "Which outside factors can I acknowledge without taking responsibility for controlling them?"
      },
      {
        id: "hopes",
        label: "Position 6",
        title: "Hopes & Concerns",
        description: "The wishes and worries you are bringing to this question, held with curiosity rather than judgment.",
        prompt: "What am I hoping for, and what fear might need reassurance or a boundary?"
      },
      {
        id: "direction",
        label: "Position 7",
        title: "A Possible Direction",
        description: "One direction to consider if you continue with the current approach; it is not a fixed prediction.",
        prompt: "What choice remains available to me, whatever the eventual outcome?"
      }
    ]
  };

  const sampleDeck = [
    { name: "The Star", suit: "Major Arcana", meaning: "A reminder to make room for renewal and small acts of trust. What restores your sense of possibility?" },
    { name: "Temperance", suit: "Major Arcana", meaning: "A call toward patient integration. Consider what becomes possible when you make space for more than one truth." },
    { name: "The Hermit", suit: "Major Arcana", meaning: "Quiet reflection may help you hear your own perspective. Solitude can be a resource when chosen with care." },
    { name: "Strength", suit: "Major Arcana", meaning: "Steadiness can be gentle. Notice where patience and self-compassion are more useful than force." },
    { name: "Six of Pentacles", suit: "Pentacles", meaning: "Consider reciprocity, support, and the balance between giving and receiving." },
    { name: "Queen of Pentacles", suit: "Pentacles", meaning: "Grounded care starts with what is tangible. What helps you feel resourced in everyday life?" },
    { name: "Eight of Cups", suit: "Cups", meaning: "A transition may begin with acknowledging what no longer feels nourishing, without rushing the next chapter." },
    { name: "Two of Cups", suit: "Cups", meaning: "Mutuality and honest exchange are worth noticing. Where can a conversation begin with curiosity?" },
    { name: "Page of Swords", suit: "Swords", meaning: "Stay curious and check assumptions. A thoughtful question may serve better than a rehearsed conclusion." },
    { name: "Four of Swords", suit: "Swords", meaning: "Rest and a pause from overthinking can be active choices. What can wait until you have more capacity?" },
    { name: "Three of Wands", suit: "Wands", meaning: "Look toward possibilities while staying connected to the next practical step you can take." },
    { name: "Four of Wands", suit: "Wands", meaning: "Notice moments of belonging, shared effort, and stability. What is already worth appreciating?" },
    { name: "Ace of Pentacles", suit: "Pentacles", meaning: "A small, concrete beginning may be available. What resource or action can help it take root?" },
    { name: "The Moon", suit: "Major Arcana", meaning: "Some parts of a situation may still be unclear. Give yourself permission to gather information before deciding." }
  ];

  const board = document.getElementById("spreadBoardContainer");
  const button3 = document.getElementById("btnMode3");
  const button7 = document.getElementById("btnMode7");
  const clarifierToggle = document.getElementById("clarifierToggle");
  const selectedPosition = document.getElementById("inspectorBadge");
  const inspectorTitle = document.getElementById("inspectorPositionTitle");
  const inspectorDescription = document.getElementById("inspectorPositionDesc");
  const inspectorPrompt = document.getElementById("inspectorPrompt");
  const emptyCard = document.getElementById("inspectorCardEmpty");
  const filledCard = document.getElementById("inspectorCardFilled");
  const cardName = document.getElementById("inspectorCardName");
  const cardSuit = document.getElementById("inspectorCardArcana");
  const cardMeaning = document.getElementById("inspectorCardMeaning");
  const boardTitle = document.getElementById("boardTitle");
  const boardStatus = document.getElementById("boardStatus");
  const spreadDescription = document.getElementById("spreadDescriptionText");
  const mobileMenuButton = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const toast = document.getElementById("toastBanner");
  const toastText = document.getElementById("toastText");

  let mode = "three";
  let selectedId = positions.three[0].id;
  let drawnCards = new Map();
  let toastTimer;

  function getPositions() {
    const result = positions[mode].slice();
    if (clarifierToggle.checked) {
      result.push({
        id: "clarifier",
        label: "Clarifier",
        title: "A Clarifying Perspective",
        description: "A small additional perspective to help you stay curious about the selected position.",
        prompt: "What new detail or question does this perspective invite me to consider?"
      });
    }
    return result;
  }

  function cardKey(id) {
    return `${mode}:${id}`;
  }

  function createSlot(position, index) {
    const key = cardKey(position.id);
    const card = drawnCards.get(key);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `spread-slot${mode === "horseshoe" && position.id !== "clarifier" ? ` hs-pos-${index + 1}` : ""}${position.id === "clarifier" ? ` is-clarifier${mode === "horseshoe" ? " hs-clarifier" : ""}` : ""}${card ? " card-deal-anim" : ""}`;
    button.dataset.position = position.id;
    button.setAttribute("aria-pressed", String(position.id === selectedId));
    button.setAttribute("aria-label", `${position.label}: ${position.title}${card ? `. ${card.name}` : ""}`);

    const label = document.createElement("span");
    label.className = "spread-slot-label";
    label.textContent = position.label;
    button.append(label);

    const title = document.createElement("span");
    title.className = "spread-slot-name";
    title.textContent = position.title;
    button.append(title);

    if (card) {
      const face = document.createElement("span");
      face.className = "spread-card-face";
      face.textContent = card.name;
      button.append(face);
    } else {
      const empty = document.createElement("span");
      empty.className = "spread-empty";
      empty.textContent = "Select to explore this position";
      button.append(empty);
    }
    return button;
  }

  function updateInspector() {
    const position = getPositions().find((item) => item.id === selectedId) || getPositions()[0];
    if (!position) return;

    selectedId = position.id;
    selectedPosition.textContent = position.label;
    inspectorTitle.textContent = position.title;
    inspectorDescription.textContent = position.description;
    inspectorPrompt.textContent = `“${position.prompt}”`;
    const card = drawnCards.get(cardKey(position.id));
    emptyCard.classList.toggle("hidden", Boolean(card));
    filledCard.classList.toggle("hidden", !card);
    if (card) {
      cardName.textContent = card.name;
      cardSuit.textContent = card.suit;
      cardMeaning.textContent = card.meaning;
    }
  }

  function renderBoard() {
    const activePositions = getPositions();
    if (!activePositions.some((position) => position.id === selectedId)) {
      selectedId = activePositions[0].id;
    }
    board.classList.toggle("is-horseshoe", mode === "horseshoe");
    board.replaceChildren(...activePositions.map(createSlot));
    boardTitle.textContent = mode === "three" ? "3-Card Weekly Check-In" : "7-Card Horseshoe Spread";
    const drawnCount = activePositions.filter((position) => drawnCards.has(cardKey(position.id))).length;
    boardStatus.textContent = drawnCount
      ? `${drawnCount} sample ${drawnCount === 1 ? "card" : "cards"} in this spread. Select a position to reflect.`
      : "Select a position or draw a sample pull.";
    spreadDescription.innerHTML = mode === "three"
      ? "<strong class=\"text-midnight\">3-Card Check-In:</strong> A quick weekly reset mapping where to focus, what to release, and one steady next step."
      : "<strong class=\"text-midnight\">7-Card Horseshoe:</strong> Explore context, present conditions, resources, and a possible direction without treating outcomes as fixed.";
    updateInspector();
  }

  function showToast(message) {
    toastText.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  function setMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;
    selectedId = positions[mode][0].id;
    button3.setAttribute("aria-pressed", String(mode === "three"));
    button7.setAttribute("aria-pressed", String(mode === "horseshoe"));
    button3.classList.toggle("bg-midnight", mode === "three");
    button3.classList.toggle("text-cream", mode === "three");
    button3.classList.toggle("shadow-sm", mode === "three");
    button3.classList.toggle("text-inkMuted", mode !== "three");
    button7.classList.toggle("bg-midnight", mode === "horseshoe");
    button7.classList.toggle("text-cream", mode === "horseshoe");
    button7.classList.toggle("shadow-sm", mode === "horseshoe");
    button7.classList.toggle("text-inkMuted", mode !== "horseshoe");
    renderBoard();
  }

  function drawReading() {
    const activePositions = getPositions();
    const shuffledDeck = sampleDeck.slice();
    for (let i = shuffledDeck.length - 1; i > 0; i -= 1) {
      const swapIndex = Math.floor(Math.random() * (i + 1));
      [shuffledDeck[i], shuffledDeck[swapIndex]] = [shuffledDeck[swapIndex], shuffledDeck[i]];
    }
    activePositions.forEach((position, index) => {
      drawnCards.set(cardKey(position.id), shuffledDeck[index]);
    });
    renderBoard();
    showToast("A sample spread is ready for reflection.");
  }

  function resetSpread() {
    drawnCards.clear();
    clarifierToggle.checked = false;
    selectedId = positions[mode][0].id;
    renderBoard();
    showToast("The spread has been reset.");
  }

  function closeMobileMenu() {
    mobileMenu.classList.add("hidden");
    mobileMenuButton.setAttribute("aria-expanded", "false");
    mobileMenuButton.setAttribute("aria-label", "Open menu");
  }

  button3.addEventListener("click", () => setMode("three"));
  button7.addEventListener("click", () => setMode("horseshoe"));
  document.getElementById("drawButton").addEventListener("click", drawReading);
  document.getElementById("resetButton").addEventListener("click", resetSpread);
  clarifierToggle.addEventListener("change", () => {
    if (!clarifierToggle.checked) drawnCards.delete(cardKey("clarifier"));
    else selectedId = "clarifier";
    renderBoard();
  });
  board.addEventListener("click", (event) => {
    const slot = event.target.closest("[data-position]");
    if (!slot) return;
    selectedId = slot.dataset.position;
    renderBoard();
  });
  mobileMenuButton.addEventListener("click", () => {
    const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
    mobileMenuButton.setAttribute("aria-expanded", String(!isOpen));
    mobileMenuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    mobileMenu.classList.toggle("hidden", isOpen);
  });
  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMobileMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });

  renderBoard();
})();
