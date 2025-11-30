document.addEventListener('DOMContentLoaded', () => {
    const loadBtn = document.getElementById('load-btn');
    const tableBody = document.getElementById('table-body');
    const tableElement = document.getElementById('trail-table');
    const form = document.getElementById('suggestion-form');
    const feedback = document.getElementById('form-feedback');

    loadBtn.addEventListener('click', () => {
        // Fetching local JSON file
        fetch('trails.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                // Clear existing data
                tableBody.innerHTML = '';
                
                data.forEach(trail => {
                    const row = document.createElement('tr');
                    
                    row.innerHTML = `
                        <td>${trail.name}</td>
                        <td>${trail.state}</td>
                        <td>${trail.difficulty}</td>
                        <td>${trail.length}</td>
                    `;
                    
                    tableBody.appendChild(row);
                });

                tableElement.classList.add('fade-in-active');
                
                // Hide button after loading
                loadBtn.style.display = 'none';
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                tableBody.innerHTML = '<tr><td colspan="4">Failed to load trail data.</td></tr>';
            });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const name = document.getElementById('hiker-name').value;
        const email = document.getElementById('hiker-email').value;
        const state = document.getElementById('trail-state').value;
        
        let errors = [];

        if (name.length < 2) {
            errors.push("Name must be at least 2 characters.");
        }
        if (!email.includes('@') || !email.includes('.')) {
            errors.push("Please enter a valid email.");
        }
        if (state === "") {
            errors.push("Please select a state.");
        }

        // Display Feedback
        if (errors.length > 0) {
            feedback.style.color = "red";
            feedback.innerHTML = errors.join("<br>");
        } else {
            feedback.style.color = "green";
            feedback.textContent = `Thanks, ${name}! We received your suggestion for ${state}.`;
            form.reset();
        }
    });
});