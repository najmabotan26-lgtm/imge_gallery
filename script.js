
// IMAGE GALLERY

const photos = [...document.querySelectorAll('.photo')];

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

let currentImage = 0;

// FILTER BUTTONS

document.querySelectorAll('.filters button').forEach(button => {

    button.addEventListener('click', () => {

        document.querySelector('.filters .active')
            .classList.remove('active');

        button.classList.add('active');

        const filter = button.dataset.filter;

        photos.forEach(photo => {

            photo.style.display =
                filter === 'all' ||
                photo.dataset.category === filter
                    ? ''
                    : 'none';

        });

    });

});

// VISIBLE PHOTOS

function visiblePhotos() {
    return photos.filter(photo =>
        photo.style.display !== 'none'
    );
}

// SHOW IMAGE

function showImage(index) {

    const visible = visiblePhotos();

    currentImage = (index + visible.length) % visible.length;

    const image = visible[currentImage].querySelector('img');

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add('open');
}

// OPEN LIGHTBOX

photos.forEach(photo => {

    photo.addEventListener('click', () => {

        showImage(visiblePhotos().indexOf(photo));

    });

});

// CLOSE LIGHTBOX

document.getElementById('closeLightbox').onclick = () => {
    lightbox.classList.remove('open');
};

// PREVIOUS IMAGE

document.getElementById('prevImage').onclick = () => {
    showImage(currentImage - 1);
};

// NEXT IMAGE

document.getElementById('nextImage').onclick = () => {
    showImage(currentImage + 1);
};

// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener('click', event => {

    if (event.target === lightbox) {
        lightbox.classList.remove('open');
    }

});

// KEYBOARD SUPPORT

document.addEventListener('keydown', event => {

    if (!lightbox.classList.contains('open')) return;

    if (event.key === 'Escape') {
        lightbox.classList.remove('open');
    }

    if (event.key === 'ArrowLeft') {
        showImage(currentImage - 1);
    }

    if (event.key === 'ArrowRight') {
        showImage(currentImage + 1);
    }

});
