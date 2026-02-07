// Sample client feedbacks
const feedbacks = [
    {
        rating: 5,
        name: "Ravi Kumar",
        text: "Amazing service! Delivered exactly what we needed. Highly recommended for all web development projects.",
        company: "TechStart Solutions"
    },
    {
        rating: 5,
        name: "Priya Sharma",
        text: "Professional team with excellent communication. Our e-commerce site looks stunning now!",
        company: "ShopEasy India"
    },
    {
        rating: 4,
        name: "Arun Patel",
        text: "Great work on our React app. Minor delay but quality was top-notch.",
        company: "DigitalFlow Pvt Ltd"
    },
    {
        rating: 5,
        name: "Meena R.",
        text: "Best decision to choose them. Transformed our outdated website into a modern masterpiece!",
        company: "GrowEasy Marketing"
    }
];

// Initialize slider
const feedbackContainer = document.getElementById('feedbackSlider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;

// Generate feedback cards
feedbacks.forEach((feedback, index) => {
    const card = document.createElement('div');
    card.className = 'feedback-card';
    card.innerHTML = `
        <div class="stars">${'⭐'.repeat(feedback.rating)}</div>
        <h3>"${feedback.text}"</h3>
        <p><strong>${feedback.name}</strong></p>
        <p class="client-name">${feedback.company}</p>
    `;
    feedbackContainer.appendChild(card);
});

const slides = document.querySelectorAll('.feedback-card');

// Slider functions
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Event listeners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

// Star rating
const stars = document.querySelectorAll('.star');
const ratingText = document.getElementById('feedbackText');
let currentRating = 0;

stars.forEach(star => {
    star.addEventListener('click', () => {
        currentRating = parseInt(star.dataset.rating);
        stars.forEach(s => s.classList.remove('active'));
        for(let i = 0; i < currentRating; i++) {
            stars[i].classList.add('active');
        }
    });
    
    star.addEventListener('mouseover', () => {
        stars.forEach((s, i) => {
            s.classList.toggle('active', i < parseInt(star.dataset.rating));
        });
    });
});

stars.forEach(star => {
    star.addEventListener('mouseout', () => {
        stars.forEach((s, i) => {
            s.classList.toggle('active', i < currentRating);
        });
    });
});

// Submit feedback
document.getElementById('submitFeedback').addEventListener('click', () => {
    if(currentRating > 0 && ratingText.value.trim()) {
        // Add new feedback to array (local storage simulation)
        feedbacks.unshift({
            rating: currentRating,
            name: "Anonymous",
            text: ratingText.value,
            company: "Client"
        });
        
        // Reset form
        currentRating = 0;
        ratingText.value = '';
        stars.forEach(s => s.classList.remove('active'));
        document.getElementById('successMsg').style.display = 'block';
        
        setTimeout(() => {
            document.getElementById('successMsg').style.display = 'none';
        }, 3000);
    } else {
        alert('Please select rating and write feedback!');
    }
});

// Initialize first slide
showSlide(0);
