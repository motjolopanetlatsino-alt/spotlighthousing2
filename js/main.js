
"use strict";

/* =========================================================
   HOMEESTATE — PROPERTY LISTINGS
   WhatsApp Contact: +266 58174686
   ========================================================= */

const WHATSAPP_NUMBER = "26658174686";

const properties = [
  {
    id: 1,
    title: "Modern Villa",
    type: "Villa",
    purpose: "Buy",
    location: "Maseru, Lesotho",
    price: 2800000,
    beds: 4,
    baths: 3,
    area: 2400,
    tag: "For Sale",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=850&auto=format&fit=crop&q=85",
    description: "A contemporary family villa with generous living spaces, landscaped outdoor areas and modern finishes."
  },
  {
    id: 2,
    title: "Luxury Apartment",
    type: "Apartment",
    purpose: "Rent",
    location: "Maseru Central, Lesotho",
    price: 55000,
    beds: 3,
    baths: 2,
    area: 1550,
    tag: "For Rent",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=850&auto=format&fit=crop&q=85",
    description: "A bright, spacious apartment close to everyday amenities and transport links."
  },
  {
    id: 3,
    title: "Independent House",
    type: "House",
    purpose: "Buy",
    location: "Pioneer, Maseru, Lesotho",
    price: 1650000,
    beds: 3,
    baths: 2,
    area: 1900,
    tag: "For Sale",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=850&auto=format&fit=crop&q=85",
    description: "Comfortable independent home with a practical floor plan and private garden."
  },
  {
    id: 4,
    title: "Garden Family Home",
    type: "House",
    purpose: "Buy",
    location: "Thetsane, Maseru, Lesotho",
    price: 1950000,
    beds: 4,
    baths: 2,
    area: 2100,
    tag: "For Sale",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=850&auto=format&fit=crop&q=85",
    description: "Family-friendly property with a landscaped garden and ample parking."
  },
  {
    id: 5,
    title: "City View Apartment",
    type: "Apartment",
    purpose: "Rent",
    location: "Maseru Central, Lesotho",
    price: 42000,
    beds: 2,
    baths: 1,
    area: 980,
    tag: "For Rent",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=850&auto=format&fit=crop&q=85",
    description: "Modern apartment with open-plan living and convenient access to the city."
  },
  {
    id: 6,
    title: "Residential Plot",
    type: "Land",
    purpose: "Buy",
    location: "Ha Mabote, Maseru, Lesotho",
    price: 850000,
    beds: 0,
    baths: 0,
    area: 3200,
    tag: "For Sale",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=850&auto=format&fit=crop&q=85",
    description: "A generous residential plot with room to plan and build your future home."
  }
];

/* =========================================================
   APPLICATION STATE
   ========================================================= */

let purpose = "Buy";
let saved = new Set();

const grid = document.getElementById("propertyGrid");

const fmt = n =>
  "M" + Number(n).toLocaleString("en-US");

const toastElement = document.getElementById("toast");

const toast = toastElement
  ? bootstrap.Toast.getOrCreateInstance(toastElement, {
      delay: 2500
    })
  : null;

/* =========================================================
   NOTIFICATIONS
   ========================================================= */

function notify(message) {
  const textElement = document.getElementById("toastText");

  if (textElement) {
    textElement.textContent = message;
  }

  if (toast) {
    toast.show();
  } else {
    console.info("[HomeEstate]", message);
  }
}

/* =========================================================
   PROPERTY FILTERING
   ========================================================= */

function getFilteredProperties() {
  const locationInput = document.getElementById("locationInput");
  const typeInput = document.getElementById("typeInput");
  const priceInput = document.getElementById("priceInput");

  const location = locationInput
    ? locationInput.value.trim().toLowerCase()
    : "";

  const type = typeInput ? typeInput.value : "All";
  const price = priceInput ? priceInput.value : "all";

  return properties.filter(property => {

    const purposeMatch =
      purpose === "Sell" ||
      property.purpose === purpose;

    const typeMatch =
      type === "All" ||
      property.type === type;

    const locationMatch =
      !location ||
      property.location.toLowerCase().includes(location);

    let priceMatch = true;

    if (price === "under1") {
      priceMatch = property.price < 1000000;
    }

    if (price === "1to2") {
      priceMatch =
        property.price >= 1000000 &&
        property.price <= 2000000;
    }

    if (price === "over2") {
      priceMatch = property.price > 2000000;
    }

    return (
      purposeMatch &&
      typeMatch &&
      locationMatch &&
      priceMatch
    );
  });
}

/* =========================================================
   PROPERTY CARD TEMPLATE
   ========================================================= */

function propertyCard(property) {

  const isSaved = saved.has(property.id);

  return `
    <article class="property-card">

      <div class="property-image">

        <img
          src="${property.image}"
          alt="${property.title} in ${property.location}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/850x550?text=Property+Image'"
        >

        <span class="listing-tag">
          ${property.tag}
        </span>

        <button
          type="button"
          class="save-property ${isSaved ? "saved" : ""}"
          data-save="${property.id}"
          aria-label="${isSaved ? "Remove saved property" : "Save property"}"
          aria-pressed="${isSaved}"
        >
          <i class="${isSaved ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>

      </div>

      <div class="property-info">

        <h3 class="property-title">
          ${property.title}
        </h3>

        <div class="property-location">
          <i class="fa-solid fa-location-dot"></i>
          ${property.location}
        </div>

        <div class="property-meta">

          ${
            property.beds
              ? `<span>
                   <i class="fa-solid fa-bed"></i>
                   ${property.beds} Beds
                 </span>`
              : ""
          }

          ${
            property.baths
              ? `<span>
                   <i class="fa-solid fa-bath"></i>
                   ${property.baths} Baths
                 </span>`
              : ""
          }

          <span>
            <i class="fa-solid fa-ruler-combined"></i>
            ${property.area.toLocaleString()} sq.ft
          </span>

        </div>

        <div class="property-bottom">

          <strong class="property-price">
            ${fmt(property.price)}
            ${property.purpose === "Rent" ? "/mo" : ""}
          </strong>

          <button
            type="button"
            class="details-btn"
            data-details="${property.id}"
          >
            View Details
          </button>

        </div>

      </div>

    </article>
  `;
}

/* =========================================================
   RENDER PROPERTIES
   ========================================================= */

function renderProperties() {

  if (!grid) {
    console.error("HomeEstate: propertyGrid element not found.");
    return;
  }

  const filtered = getFilteredProperties();

  grid.innerHTML = filtered
    .map(propertyCard)
    .join("");

  const noResults = document.getElementById("noResults");

  if (noResults) {
    noResults.classList.toggle(
      "d-none",
      filtered.length > 0
    );
  }

  updateSavedCount();
}

/* =========================================================
   SAVED PROPERTY COUNT
   ========================================================= */

function updateSavedCount() {

  const savedCount = document.getElementById("savedCount");

  if (savedCount) {
    savedCount.textContent = saved.size;
  }
}

/* =========================================================
   PURPOSE TABS
   ========================================================= */

document.querySelectorAll(".purpose-tab").forEach(button => {

  button.addEventListener("click", () => {

    purpose = button.dataset.purpose;

    document.querySelectorAll(".purpose-tab").forEach(tab => {
      tab.classList.toggle("active", tab === button);
    });

    if (purpose === "Sell") {
      notify(
        "Want to sell your property? Contact our property team using WhatsApp."
      );
    }

    renderProperties();
  });

});

/* =========================================================
   SEARCH FORM
   ========================================================= */

const propertySearch = document.getElementById("propertySearch");

if (propertySearch) {

  propertySearch.addEventListener("submit", event => {

    event.preventDefault();

    renderProperties();

    const propertiesSection =
      document.getElementById("properties");

    if (propertiesSection) {
      propertiesSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });

}

/* =========================================================
   SHOW ALL PROPERTIES
   ========================================================= */

const showAllButton = document.getElementById("showAll");

if (showAllButton) {

  showAllButton.addEventListener("click", () => {

    purpose = "Buy";

    document.querySelectorAll(".purpose-tab").forEach(tab => {
      tab.classList.toggle(
        "active",
        tab.dataset.purpose === "Buy"
      );
    });

    const locationInput =
      document.getElementById("locationInput");

    const typeInput =
      document.getElementById("typeInput");

    const priceInput =
      document.getElementById("priceInput");

    if (locationInput) locationInput.value = "";
    if (typeInput) typeInput.value = "All";
    if (priceInput) priceInput.value = "all";

    renderProperties();

  });

}

/* =========================================================
   PROPERTY DETAILS MODAL
   ========================================================= */

function showPropertyDetails(property) {

  const titleElement =
    document.getElementById("propertyModalTitle");

  const bodyElement =
    document.getElementById("propertyModalBody");

  const enquiryButton =
    document.getElementById("propertyEnquiry");

  if (!titleElement || !bodyElement || !enquiryButton) {
    console.error("HomeEstate: Property modal elements missing.");
    return;
  }

  titleElement.textContent = property.title;

  bodyElement.innerHTML = `

    <img
      class="detail-image mb-3"
      src="${property.image}"
      alt="${property.title}"
      onerror="this.onerror=null;this.src='https://placehold.co/850x550?text=Property+Image'"
    >

    <div class="detail-price">
      ${fmt(property.price)}
      ${property.purpose === "Rent" ? "/month" : ""}
    </div>

    <p class="text-muted small">
      <i class="fa-solid fa-location-dot text-primary"></i>
      ${property.location}
    </p>

    <p class="small">
      ${property.description}
    </p>

    <div class="d-flex gap-3 flex-wrap small text-secondary">

      ${
        property.beds
          ? `<span>
               <i class="fa-solid fa-bed"></i>
               ${property.beds} bedrooms
             </span>`
          : ""
      }

      ${
        property.baths
          ? `<span>
               <i class="fa-solid fa-bath"></i>
               ${property.baths} bathrooms
             </span>`
          : ""
      }

      <span>
        <i class="fa-solid fa-ruler-combined"></i>
        ${property.area.toLocaleString()} sq.ft
      </span>

    </div>

  `;

  /* WhatsApp enquiry with updated contact number */

  const enquiryMessage =
    `Hello HomeEstate, I am interested in ${property.title} in ${property.location}. ` +
    `The listed price is ${fmt(property.price)}${property.purpose === "Rent" ? " per month" : ""}. ` +
    `Please share more information about this property.`;

  enquiryButton.href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryMessage)}`;

  enquiryButton.target = "_blank";
  enquiryButton.rel = "noopener noreferrer";

  enquiryButton.innerHTML = `
    <i class="fa-brands fa-whatsapp"></i>
    Enquire on WhatsApp
  `;

  bootstrap.Modal
    .getOrCreateInstance(
      document.getElementById("propertyModal")
    )
    .show();
}

/* =========================================================
   PROPERTY GRID EVENTS
   ========================================================= */

if (grid) {

  grid.addEventListener("click", event => {

    /* SAVE / UNSAVE PROPERTY */

    const saveButton = event.target.closest("[data-save]");

    if (saveButton) {

      const id = Number(saveButton.dataset.save);

      if (saved.has(id)) {
        saved.delete(id);
        notify("Property removed from favourites.");
      } else {
        saved.add(id);
        notify("Property saved to favourites.");
      }

      renderProperties();
      return;
    }

    /* VIEW PROPERTY DETAILS */

    const detailsButton =
      event.target.closest("[data-details]");

    if (detailsButton) {

      const id = Number(detailsButton.dataset.details);

      const property = properties.find(item => item.id === id);

      if (!property) {
        notify("Property could not be found.");
        return;
      }

      showPropertyDetails(property);
    }

  });

}

/* =========================================================
   SAVED PROPERTIES BUTTON
   ========================================================= */

const savedButton = document.getElementById("savedButton");

if (savedButton) {

  savedButton.addEventListener("click", () => {

    if (saved.size === 0) {
      notify("You have not saved any properties yet.");
      return;
    }

    const savedProperties = properties.filter(property =>
      saved.has(property.id)
    );

    const names = savedProperties
      .map(property => property.title)
      .join(", ");

    notify("Saved properties: " + names);

  });

}

/* =========================================================
   FOOTER YEAR
   ========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================================
   INITIALIZE
   ========================================================= */

renderProperties();

console.log(
  "HomeEstate property listings loaded successfully."
);

console.log(
  "WhatsApp enquiry number:",
  WHATSAPP_NUMBER
);
