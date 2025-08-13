const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const destinationForm = document.getElementById("destinationForm");
const placeInput = document.getElementById("place");
const itineraryInput = document.getElementById("itinerary");
const cardContainer = document.getElementById("cardContainer");
const viewModal = document.getElementById("viewModal");
const viewPlace = document.getElementById("viewPlace");
const viewItinerary = document.getElementById("viewItinerary");
const closeViewModal = document.getElementById("closeViewModal");
const modalTitle = document.getElementById("modalTitle");

let editIndex = null;

function loadCards() {
  const data = JSON.parse(localStorage.getItem("destinations")) || [];
  data.forEach((item, index) => createCard(item.place, item.itinerary, index));
}

function saveToLocalStorage() {
  const cards = document.querySelectorAll(".card");
  const data = Array.from(cards).map(card => ({
    place: card.dataset.place,
    itinerary: card.dataset.itinerary
  }));
  localStorage.setItem("destinations", JSON.stringify(data));
}

function createCard(place, itinerary, index) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.place = place;
  card.dataset.itinerary = itinerary;

  const title = document.createElement("h3");
  title.textContent = place;

  const summary = document.createElement("p");
  summary.textContent = itinerary.split("\n")[0];

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";
  editBtn.onclick = (e) => {
    e.stopPropagation();
    editIndex = index;
    modalTitle.textContent = "Edit Destination";
    placeInput.value = place;
    itineraryInput.value = itinerary;
    modal.style.display = "flex";
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = (e) => {
    e.stopPropagation();
    card.remove();
    saveToLocalStorage();
  };

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  card.appendChild(title);
  card.appendChild(summary);
  card.appendChild(actions);

  card.onclick = () => {
    viewPlace.textContent = place;
    viewItinerary.textContent = itinerary;
    viewModal.style.display = "flex";
  };

  cardContainer.appendChild(card);
}

addBtn.onclick = () => {
  modalTitle.textContent = "Add Destination";
  placeInput.value = "";
  itineraryInput.value = "";
  editIndex = null;
  modal.style.display = "flex";
};

closeModal.onclick = cancelBtn.onclick = () => {
  modal.style.display = "none";
};

closeViewModal.onclick = () => {
  viewModal.style.display = "none";
};

destinationForm.onsubmit = (e) => {
  e.preventDefault();
  const place = placeInput.value.trim();
  const itinerary = itineraryInput.value.trim();
  if (!place || !itinerary) return;

  if (editIndex !== null) {
    cardContainer.innerHTML = "";
    const data = JSON.parse(localStorage.getItem("destinations")) || [];
    data[editIndex] = { place, itinerary };
    localStorage.setItem("destinations", JSON.stringify(data));
    loadCards();
  } else {
    createCard(place, itinerary);
    saveToLocalStorage();
  }

  modal.style.display = "none";
};

window.onload = loadCards;


// Close modal when clicking the ← Back button
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('viewModal').style.display = 'none';
  });
});


