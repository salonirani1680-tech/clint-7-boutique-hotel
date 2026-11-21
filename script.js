
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");

    menuToggle.textContent =
        navbar.classList.contains("open") ? "✕" : "☰";
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// Amenities Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const amenityCards = document.querySelectorAll(".amenity-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        amenityCards.forEach(card => {
            if (
                category === "all" ||
                card.dataset.category === category
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// Gallery Lightbox
const galleryImages = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(image => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("show");
        closeLightbox.focus();
    });
});

function hideLightbox() {
    lightbox.classList.remove("show");
    lightboxImage.src = "";
}

closeLightbox.addEventListener("click", hideLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        hideLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideLightbox();
    }
});

// Booking Date Validation
const checkIn = document.getElementById("checkIn");
const checkOut = document.getElementById("checkOut");

const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

checkIn.min = localToday;
checkOut.min = localToday;

checkIn.addEventListener("change", () => {
    checkOut.min = checkIn.value || localToday;

    if (checkOut.value && checkOut.value <= checkIn.value) {
        checkOut.value = "";
    }
});

// Booking Form
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const guests = document.getElementById("guests").value;
    const room = document.getElementById("roomType").value;

    if (!name || !email || !checkIn.value || !checkOut.value) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all required details.";
        return;
    }

    if (checkIn.value < localToday || checkOut.value <= checkIn.value) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please select valid check-in and check-out dates.";
        return;
    }

    const bookingDetails = {
        name,
        email,
        checkIn: checkIn.value,
        checkOut: checkOut.value,
        guests,
        room
    };

    console.log("Booking Enquiry:", bookingDetails);

    formMessage.style.color = "#287849";
    formMessage.textContent =
        `Thank you ${name}! Your demo booking enquiry has been submitted successfully.`;

    bookingForm.reset();

    checkIn.min = localToday;
    checkOut.min = localToday;
});

// Back To Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
