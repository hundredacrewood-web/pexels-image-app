async function searchImages() {
    const input = document.getElementById('searchInput').value;
    const gallery = document.getElementById('imageGrid');

    if (!input) {
        alert("Please enter a search term");
        return;
    }

    // Clear previous results
    gallery.innerHTML = '<p>Loading...</p>';

    try {
        // Call OUR Python backend, not Pexels directly
        const response = await fetch(`/get-images?query=${input}`);
        const data = await response.json();

        // Clear loading text
        gallery.innerHTML = '';

        if (data.photos && data.photos.length > 0) {
            data.photos.forEach(photo => {
                const imgElement = document.createElement('img');
                imgElement.src = photo.src.medium; // Use medium size image
                imgElement.alt = photo.alt;
                
                // Add link to original photographer (Good practice for Pexels)
                imgElement.title = `Photo by ${photo.photographer}`;
                
                gallery.appendChild(imgElement);
            });
        } else {
            gallery.innerHTML = '<p>No results found.</p>';
        }

    } catch (error) {
        console.error('Error:', error);
        gallery.innerHTML = '<p>Something went wrong!</p>';
    }
}

// Allow pressing "Enter" key to search
document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchImages();
    }
});