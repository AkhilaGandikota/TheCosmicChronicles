const planetData = {
    sun: {
        name: "The Sun",
        background: "https://i.pinimg.com/736x/fb/54/03/fb540316cefcbe69d081b0341981d0de.jpg",
        description: "The Sun is the star at the center of our Solar System. It is a nearly perfect sphere of hot plasma, heated to incandescence by nuclear fusion reactions in its core. The Sun radiates energy in the form of light, ultraviolet, and infrared radiation, providing the energy that supports nearly all life on Earth.",
        stats: {
            flightTime: "Not Available",
            distance: "149.6 million km",
            firstVisit: "Never",
            diameter: "1.39 million kilometers",
            temperature: "5,500°C (surface)",
            mass: "1.989 × 10^30 kg",
            composition: "Hydrogen (73%), Helium (25%)"
        }
    },
    mercury: {
        name: "Mercury",
        background: "https://i.pinimg.com/736x/c5/14/17/c514178da4cb7f80970d5a6e9fc9dab2.jpg",
        description: "Mercury is the smallest and innermost planet in the Solar System. Its surface is heavily cratered, similar to Earth's Moon. Despite being the closest planet to the Sun, some of its craters contain water ice due to the lack of atmosphere to trap heat.",
        stats: {
            flightTime: "115 days",
            distance: "77.3 million km",
            firstVisit: "1974",
            diameter: "4,879 kilometers",
            temperature: "-180°C to 430°C",
            mass: "3.285 × 10^23 kg",
            composition: "Iron, Nickel, Silicate rocks"
        }
    },
    venus: {
        name: "Venus",
        background: "https://i.pinimg.com/736x/e9/d7/5e/e9d75ef93f6392e1304149956ab9bb8b.jpg",
        description: "Venus is often called Earth's sister planet due to their similar size and mass. However, its thick atmosphere creates a runaway greenhouse effect, making it the hottest planet in our solar system despite not being closest to the Sun.",
        stats: {
            flightTime: "100 days",
            distance: "38.2 million km",
            firstVisit: "1962",
            diameter: "12,104 kilometers",
            temperature: "462°C average",
            mass: "4.867 × 10^24 kg",
            composition: "Carbon dioxide, Nitrogen, Sulfuric acid clouds"
        }
    },
    earth: {
        name: "Earth",
        background: "https://i.pinimg.com/736x/c1/6c/4b/c16c4bf87b9b641290ea6635ad9b36bf.jpg",
        description: "Earth is our home planet and the only known world to harbor life. It has one natural satellite, the Moon, and is the third planet from the Sun. Earth's atmosphere and magnetic field protect life from harmful solar radiation.",
        stats: {
            flightTime: "You are here",
            distance: "0 km (home)",
            firstVisit: "4.5 billion years ago",
            diameter: "12,742 kilometers",
            temperature: "15°C average",
            mass: "5.972 × 10^24 kg",
            composition: "Nitrogen, Oxygen, Water"
        }
    },
    mars: {
        name: "Mars",
        background: "https://i.pinimg.com/736x/13/8f/c1/138fc1de85f0b20bfd788710f65ef3ec.jpg",
        description: "Mars, the Red Planet, is a cold desert world with a thin atmosphere. It has the largest volcano in the solar system, Olympus Mons, and a grand canyon, Valles Marineris, that would stretch across the United States.",
        stats: {
            flightTime: "7 months",
            distance: "225 million km",
            firstVisit: "1965",
            diameter: "6,779 kilometers",
            temperature: "-63°C average",
            mass: "6.39 × 10^23 kg",
            composition: "Carbon dioxide, Iron oxide (rust)"
        }
    },
    jupiter: {
        name: "Jupiter",
        background: "https://i.pinimg.com/736x/30/f4/93/30f493c6fc2757b374da63c80094b885.jpg",
        description: "Jupiter is the largest planet in our solar system and a gas giant. Its Great Red Spot is a giant storm that has been raging for hundreds of years. Jupiter has at least 79 moons, including the four large Galilean moons.",
        stats: {
            flightTime: "6 years",
            distance: "628.7 million km",
            firstVisit: "1973",
            diameter: "139,820 kilometers",
            temperature: "-110°C average",
            mass: "1.898 × 10^27 kg",
            composition: "Hydrogen, Helium, Methane"
        }
    },
    saturn: {
        name: "Saturn",
        background: "https://i.pinimg.com/736x/38/d8/d0/38d8d014780c0cf5247ddfb7389c1252.jpg",
        description: "Saturn is famous for its spectacular ring system, composed mainly of ice particles, rocky debris, and dust. It's another gas giant with a beautiful yellowish hue and at least 82 moons, including Titan, which has a thick atmosphere.",
        stats: {
            flightTime: "7 years",
            distance: "1.2 billion km",
            firstVisit: "1979",
            diameter: "116,460 kilometers",
            temperature: "-140°C average",
            mass: "5.683 × 10^26 kg",
            composition: "Hydrogen, Helium, Ice rings"
        }
    },
    uranus: {
        name: "Uranus",
        background: "https://i.pinimg.com/736x/d6/40/13/d64013d9c9b27b3d9068b219db136e21.jpg",
        description: "Uranus is an ice giant that rotates on its side, likely due to a massive impact early in its history. It has a blue-green color due to methane in its atmosphere and has 27 known moons named after literary characters.",
        stats: {
            flightTime: "8.5 years",
            distance: "2.6 billion km",
            firstVisit: "1986",
            diameter: "50,724 kilometers",
            temperature: "-195°C average",
            mass: "8.681 × 10^25 kg",
            composition: "Hydrogen, Helium, Methane ice"
        }
    },
    neptune: {
        name: "Neptune",
        background: "https://i.pinimg.com/736x/10/83/4e/10834ef07a5802a56e06cfeecac5a9ba.jpg",
        description: "Neptune is the windiest planet, with speeds reaching 2,100 km/h. It's the last of the ice giants and has 14 known moons. Its blue color comes from methane in its atmosphere, and it has a dynamic system of storms similar to Jupiter's.",
        stats: {
            flightTime: "12 years",
            distance: "4.3 billion km",
            firstVisit: "1989",
            diameter: "49,244 kilometers",
            temperature: "-200°C average",
            mass: "1.024 × 10^26 kg",
            composition: "Hydrogen, Helium, Methane ice"
        }
    }
};

const modalHTML = `
    <div class="planet-modal">
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="planet-detail-content">
                <div class="planet-header">
                    <h2></h2>
                    <p class="planet-description"></p>
                </div>
                <div class="planet-details-grid">
                    <div class="detail-item">
                        <span class="label">Diameter</span>
                        <span class="value diameter"></span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Temperature</span>
                        <span class="value temperature"></span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Mass</span>
                        <span class="value mass"></span>
                    </div>
                    <div class="detail-item">
                        <span class="label">Composition</span>
                        <span class="value composition"></span>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const planetsWrapper = document.querySelector('.planets-wrapper');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const container = document.querySelector('.space-container');
    
    // Navigation Functions
    const handleNavigation = (direction) => {
        planetsWrapper.scrollBy({
            left: direction * 200,
            behavior: 'smooth'
        });
    };

    // Event Listeners for Navigation
    prevBtn.addEventListener('click', () => handleNavigation(-1));
    nextBtn.addEventListener('click', () => handleNavigation(1));

    // Planet Information Update Functions
    const updatePlanetInfo = (planet) => {
        document.querySelector('.planet-name').textContent = planet.name;
        document.querySelector('.flightTime').textContent = planet.stats.flightTime;
        document.querySelector('.distance').textContent = planet.stats.distance;
        document.querySelector('.firstVisit').textContent = planet.stats.firstVisit;
    };

    const updateModalContent = (planet) => {
        modal.querySelector('h2').textContent = planet.name;
        modal.querySelector('.planet-description').textContent = planet.description;
        modal.querySelector('.diameter').textContent = planet.stats.diameter;
        modal.querySelector('.temperature').textContent = planet.stats.temperature;
        modal.querySelector('.mass').textContent = planet.stats.mass;
        modal.querySelector('.composition').textContent = planet.stats.composition;
    };

    // Planet Hover and Click Effects
    const planetItems = document.querySelectorAll('.planet-item');
planetItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        const planetKey = item.dataset.planet;
        const planet = planetData[planetKey];
        
        // Update background with smooth transition
        container.style.transition = 'background-image 0.5s ease';
        container.style.backgroundImage = `url(${planet.background})`;
        container.style.backgroundSize = 'cover';
        container.style.backgroundPosition = 'center';
        
        updatePlanetInfo(planet);
        
        // Update active state
        planetItems.forEach(p => p.classList.remove('active'));
        item.classList.add('active');
    });

    item.addEventListener('mouseleave', () => {
        // Smooth transition back to black
        container.style.transition = 'background-image 0.5s ease';
        container.style.backgroundImage = 'none';
        container.style.backgroundColor = '#000';
    });

        item.addEventListener('click', () => {
            const planet = planetData[item.dataset.planet];
            updateModalContent(planet);
            modal.style.display = 'flex';
        });
    });

    // Modal Setup and Handlers
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = document.querySelector('.planet-modal');
    const closeModal = document.querySelector('.close-modal');

    closeModal.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // Scroll Handling
    planetsWrapper.addEventListener('wheel', (e) => {
        e.preventDefault();
        planetsWrapper.scrollLeft += e.deltaY;
    });

    // Touch and Drag Scroll
    let isDown = false;
    let startX;
    let scrollLeft;

    const handleDragStart = (e) => {
        isDown = true;
        planetsWrapper.classList.add('grabbing');
        startX = e.pageX - planetsWrapper.offsetLeft;
        scrollLeft = planetsWrapper.scrollLeft;
    };

    const handleDragEnd = () => {
        isDown = false;
        planetsWrapper.classList.remove('grabbing');
    };

    const handleDragMove = (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - planetsWrapper.offsetLeft;
        const walk = (x - startX) * 2;
        planetsWrapper.scrollLeft = scrollLeft - walk;
    };

    planetsWrapper.addEventListener('mousedown', handleDragStart);
    planetsWrapper.addEventListener('mouseleave', handleDragEnd);
    planetsWrapper.addEventListener('mouseup', handleDragEnd);
    planetsWrapper.addEventListener('mousemove', handleDragMove);

    // Book Flight Button
    const bookButton = document.querySelector('.book-flight');
    bookButton.addEventListener('click', () => {
        const selectedPlanet = document.querySelector('.planet-item.active');
        if (selectedPlanet) {
            alert(`Booking flight to ${planetData[selectedPlanet.dataset.planet].name}!`);
        } else {
            alert('Please select a destination first!');
        }
    });

    // Initialize with first planet
    const firstPlanet = planetItems[0];
    const firstPlanetKey = firstPlanet.dataset.planet;
    updatePlanetInfo(planetData[firstPlanetKey]);
    firstPlanet.classList.add('active');
});