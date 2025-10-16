document.addEventListener('DOMContentLoaded', () => {
    const userCard = document.getElementById('user-card');
    const userPhoto = document.getElementById('user-photo');
    const userName = document.getElementById('user-name');
    const userGender = document.getElementById('user-gender');
    const userAge = document.getElementById('user-age');
    const userLocation = document.getElementById('user-location');
    const userEmail = document.getElementById('user-email');
    const userPhone = document.getElementById('user-phone');
    const refreshButton = document.getElementById('refresh-button');
    const loadingSpinner = document.getElementById('loading-spinner');
    const confettiContainer = document.getElementById('confetti');
    const shareButton = document.getElementById('share-button');
    const particlesContainer = document.getElementById('particles-js');

    // Buat partikel latar belakang
    function createParticles() {
        for (let i = 0; i < 100; i++) { // Buat 100 partikel
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.width = `${Math.random() * 10 + 5}px`; // Ukuran acak
            particle.style.height = particle.style.width;
            particle.style.background = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.1})`; // Warna transparan
            particle.style.position = 'absolute';
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 10 + 5}s`; // Durasi acak
            particlesContainer.appendChild(particle);
        }
    }
    createParticles(); // Jalankan saat halaman dimuat

    function createConfetti() {
        confettiContainer.innerHTML = '';
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.animationDelay = `${Math.random() * 2}s`;
            confettiContainer.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    shareButton.addEventListener('click', () => {
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({ title: 'Profil Pengguna Acak', url });
        } else {
            alert('Fitur share tidak didukung di browser ini.');
        }
    });

    async function fetchUser() {
        loadingSpinner.style.display = 'flex';
        userCard.style.display = 'none';
        createConfetti();

        try {
            const response = await fetch('https://randomuser.me/api/');
            const data = await response.json();
            const user = data.results[0];

            userPhoto.src = user.picture.large;
            userPhoto.alt = `${user.name.first} ${user.name.last}`;
            userName.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
            userGender.textContent = user.gender;
            userAge.textContent = user.dob.age;
            userLocation.textContent = `${user.location.city}, ${user.location.country}`;
            userEmail.textContent = user.email;
            userPhone.textContent = user.phone;

            loadingSpinner.style.display = 'none';
            userCard.style.display = 'flex';
            userCard.style.animation = 'fadeIn 1s forwards';
        } catch (error) {
            console.error(error);
            userName.textContent = 'Gagal memuat';
        }
    }

    fetchUser();
    refreshButton.addEventListener('click', fetchUser);
});