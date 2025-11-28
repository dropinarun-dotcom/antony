// Navbar Section Switching
const menuLinks = document.querySelectorAll('.menu a');
const sections = document.querySelectorAll('.content-section');

menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('data-section');
        sections.forEach(sec => {
            if(sec.id === target) sec.classList.add('active');
            else sec.classList.remove('active');
        });
    });
});

// Movie Buttons + Google Link
const movieButtons = document.querySelectorAll('.movie-btn');
const movieDisplay = document.getElementById('movieDisplay');
const movieName = document.getElementById('movieName');
const playBtn = document.getElementById('playBtn');

let selectedLink = '';

movieButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-movie');
        const link = btn.getAttribute('data-link');

        movieName.textContent = name;
        selectedLink = link;

        movieDisplay.style.display = 'block';
    });
});

playBtn.addEventListener('click', () => {
    if(selectedLink){
        window.open(selectedLink, 'https://drive.google.com/drive/folders/1Q9MKLRiy_QqmOx90-s3K16ugtJb_Gw0B?usp=sharing'); // Opens Google link in new tab
    }
});
