const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');

function fetchUserData() {
    userContainer.innerHTML = '<p>Loading data...</p>';

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(users => {
            userContainer.innerHTML = ''; // Clear previous content

            users.forEach(user => {
                const card = document.createElement('div');
                card.classList.add('user-card');

                card.innerHTML = `
                    <h2>${user.name}</h2>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
                `;

                userContainer.appendChild(card);
            });
        })
        .catch(error => {
            userContainer.innerHTML = `<p style="color:red;">Error fetching data: ${error.message}</p>`;
        });
}

// Event listener for reload button
reloadBtn.addEventListener('click', fetchUserData);

// Initial data fetch
fetchUserData();
