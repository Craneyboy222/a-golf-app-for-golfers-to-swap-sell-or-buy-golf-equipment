/* JavaScript */
(function() {
  const apiEndpoint = '/api';
  const token = localStorage.getItem('authToken');

  async function fetchListings() {
    try {
      const response = await fetch(`${apiEndpoint}/listings`);
      if (!response.ok) throw new Error('Failed to fetch listings');
      const data = await response.json();
      renderListings(data);
    } catch (error) {
      console.error('Error fetching listings:', error);
    }
  }

  function renderListings(listings) {
    const listingsContainer = document.getElementById('listings');
    listingsContainer.innerHTML = '';
    listings.forEach(listing => {
      const listingElement = document.createElement('div');
      listingElement.className = 'listing';
      listingElement.innerHTML = `
        <h2>${listing.title}</h2>
        <p>${listing.description}</p>
        <img src="${listing.images[0]}" alt="${listing.title}" />
        <p>Price: $${listing.price}</p>
      `;
      listingsContainer.appendChild(listingElement);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    fetchListings();
  });
})();
