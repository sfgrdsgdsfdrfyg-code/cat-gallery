document.addEventListener('DOMContentLoaded', function() {
    // Load cat images from /media/myfiles/Kotki
    const catImages = [
        "4rococ.jpg",
        "cute_aww_tree_misty.jpg",
        "cutecat2-apng.apng",
        "cutecat2.gif",
        "cutecat3.png",
        "cutecat3-vlc.png",
        "cutecat4-extra1.png",
        "cutecat4-extra2.png",
        "cutecat4-extra3.png",
        "cutecat4.jpg",
        "cutecat5.jpg",
        "cutecat6.jpg",
        "cutecat.jpg",
        "lily1.jpg",
        "lily2.jpg",
        "misty.jpg",
        "OSKAR.jpg",
        "pixie.jpg",
        "rocco1.jpg",
        "rocco3.jpg",
        "roccoinbackground.jpg",
        "rocco.jpg"
    ];
    
    const gallery = document.getElementById('cat-gallery');
    
    catImages.forEach(image => {
        const catCard = document.createElement('div');
        catCard.className = 'cat-card';
        
        const catImage = document.createElement('img');
        catImage.src = `./images/${image}`;
        catImage.alt = `Cat image ${image}`;
        catImage.className = 'cat-image';
        
        const catInfo = document.createElement('div');
        catInfo.className = 'cat-info';
        
        const catName = document.createElement('h3');
        catName.className = 'cat-name';
        catName.textContent = image.replace('.jpg', '').replace('_', ' ').replace('.png', '').replace('.gif', '').replace('.apng', '');
        
        const catBreed = document.createElement('p');
        catBreed.className = 'cat-breed';
        catBreed.textContent = 'Domestic Shorthair';
        
        catInfo.appendChild(catName);
        catInfo.appendChild(catBreed);
        
        catCard.appendChild(catImage);
        catCard.appendChild(catInfo);
        
        gallery.appendChild(catCard);
    });
});