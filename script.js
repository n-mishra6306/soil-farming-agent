// Soil Farming Agent JavaScript
        // Data storage
        const soilData = JSON.parse(localStorage.getItem('soilData')) || [
            {
                id: 1,
                name: "Sandy Soil",
                description: "Light, warm, dry and tends to be acidic and low in nutrients.",
                crops: "Carrots, Radishes, Potatoes, Lettuce"
            },
            {
                id: 2,
                name: "Clay Soil",
                description: "Heavy soil that benefits from high nutrients. Stays wet and cold in winter and dries out in summer.",
                crops: "Broccoli, Cabbage, Kale, Beans"
            }
        ];
        
        const distributorData = JSON.parse(localStorage.getItem('distributorData')) || [
            {
                id: 1,
                name: "Green Thumb Distributors",
                contact: "contact@greenthumb.com, (555) 123-4567",
                soils: "Sandy Soil, Loamy Soil"
            },
            {
                id: 2,
                name: "Clay Masters",
                contact: "info@claymasters.com, (555) 987-6543",
                soils: "Clay Soil, Silty Soil"
            }
        ];
        
        const adminAccount = {
            email: "admin@soil.com",
            password: "admin123"
        };
        
        let currentUser = null;
        let isAdmin = false;

        // DOM Elements
        const notification = document.getElementById('notification');
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        // Initialize the application
        function initApp() {
            updateLocalStorage();
            renderSoilList();
            renderDistributorList();
            renderAdminSoilList();
            renderAdminDistributorList();
            
            // Check if user is logged in
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                updateAuthUI();
            }
            
            // Check if admin is logged in
            const savedAdmin = localStorage.getItem('isAdmin');
            if (savedAdmin === 'true') {
                isAdmin = true;
                document.getElementById('admin-nav').style.display = 'block';
            }
            
            // Set up form event listeners
            document.getElementById('register-form').addEventListener('submit', handleRegister);
            document.getElementById('login-form').addEventListener('submit', handleLogin);
            document.getElementById('admin-login-form').addEventListener('submit', handleAdminLogin);
            document.getElementById('add-soil-form').addEventListener('submit', handleAddSoil);
            document.getElementById('add-distributor-form').addEventListener('submit', handleAddDistributor);
            
            // Mobile menu toggle
            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', function(event) {
                if (!event.target.closest('nav') && !event.target.closest('.menu-toggle')) {
                    navMenu.classList.remove('active');
                }
            });
        }
        
        // Update localStorage with current data
        function updateLocalStorage() {
            localStorage.setItem('soilData', JSON.stringify(soilData));
            localStorage.setItem('distributorData', JSON.stringify(distributorData));
        }
        
        // Show notification
        function showNotification(message, isError = false) {
            notification.textContent = message;
            notification.style.backgroundColor = isError ? '#F44336' : '#4CAF50';
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }
        
        // Show a specific page
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show the requested page
            document.getElementById(pageId).classList.add('active');
            
            // Close mobile menu when navigating
            navMenu.classList.remove('active');
        }
        
        // Handle user registration
        function handleRegister(e) {
            e.preventDefault();
            const name = document.getElementById('reg-name').value;
            const email = document.getElementById('reg-email').value;
            const password = document.getElementById('reg-password').value;
            
            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.find(user => user.email === email)) {
                showNotification('User with this email already exists', true);
                return;
            }
            
            // Add new user
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            
            showNotification('Registration successful! Please login.');
            showPage('login');
            
            // Clear form
            document.getElementById('register-form').reset();
        }
        
        // Handle user login
        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(user => user.email === email && user.password === password);
            
            if (user) {
                currentUser = user;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                updateAuthUI();
                showNotification('Login successful!');
                showPage('home');
            } else {
                showNotification('Invalid email or password', true);
            }
            
            // Clear form
            document.getElementById('login-form').reset();
        }
        
        // Handle admin login
        function handleAdminLogin(e) {
            e.preventDefault();
            const email = document.getElementById('admin-email').value;
            const password = document.getElementById('admin-password').value;
            
            if (email === adminAccount.email && password === adminAccount.password) {
                isAdmin = true;
                localStorage.setItem('isAdmin', 'true');
                document.getElementById('admin-nav').style.display = 'block';
                showNotification('Admin login successful!');
                showPage('admin-dashboard');
            } else {
                showNotification('Invalid admin credentials', true);
            }
            
            // Clear form
            document.getElementById('admin-login-form').reset();
        }
        
        // Update UI based on authentication status
        function updateAuthUI() {
            const authNav = document.getElementById('auth-nav');
            
            if (currentUser) {
                authNav.innerHTML = `<a href="#" onclick="handleLogout()">Logout (${currentUser.name})</a>`;
            } else {
                authNav.innerHTML = `
                    <a href="#" onclick="showPage('login')">Login</a> | 
                    <a href="#" onclick="showPage('register')">Register</a>
                `;
            }
        }
        
        // Handle logout
        function handleLogout() {
            currentUser = null;
            isAdmin = false;
            localStorage.removeItem('currentUser');
            localStorage.removeItem('isAdmin');
            document.getElementById('admin-nav').style.display = 'none';
            updateAuthUI();
            showNotification('Logged out successfully');
            showPage('home');
        }
        
        // Render soil list for users
        function renderSoilList() {
            const soilList = document.getElementById('soil-list');
            soilList.innerHTML = '';
            
            soilData.forEach(soil => {
                const soilItem = document.createElement('div');
                soilItem.className = 'soil-item';
                soilItem.innerHTML = `
                    <h3>${soil.name}</h3>
                    <p><strong>Description:</strong> ${soil.description}</p>
                    <p><strong>Suitable Crops:</strong> ${soil.crops}</p>
                `;
                soilList.appendChild(soilItem);
            });
        }
        
        // Render distributor list for users
        function renderDistributorList() {
            const distributorList = document.getElementById('distributor-list');
            distributorList.innerHTML = '';
            
            distributorData.forEach(distributor => {
                const distributorItem = document.createElement('div');
                distributorItem.className = 'distributor-item';
                distributorItem.innerHTML = `
                    <h3>${distributor.name}</h3>
                    <p><strong>Contact:</strong> ${distributor.contact}</p>
                    <p><strong>Specialized Soils:</strong> ${distributor.soils}</p>
                `;
                distributorList.appendChild(distributorItem);
            });
        }
        
        // Render soil list for admin
        function renderAdminSoilList() {
            const adminSoilList = document.getElementById('admin-soil-list');
            adminSoilList.innerHTML = '';
            
            soilData.forEach(soil => {
                const soilItem = document.createElement('div');
                soilItem.className = 'soil-item';
                soilItem.innerHTML = `
                    <h3>${soil.name}</h3>
                    <p><strong>Description:</strong> ${soil.description}</p>
                    <p><strong>Suitable Crops:</strong> ${soil.crops}</p>
                    <button class="btn" onclick="deleteSoil(${soil.id})">Delete</button>
                `;
                adminSoilList.appendChild(soilItem);
            });
        }
        
        // Render distributor list for admin
        function renderAdminDistributorList() {
            const adminDistributorList = document.getElementById('admin-distributor-list');
            adminDistributorList.innerHTML = '';
            
            distributorData.forEach(distributor => {
                const distributorItem = document.createElement('div');
                distributorItem.className = 'distributor-item';
                distributorItem.innerHTML = `
                    <h3>${distributor.name}</h3>
                    <p><strong>Contact:</strong> ${distributor.contact}</p>
                    <p><strong>Specialized Soils:</strong> ${distributor.soils}</p>
                    <button class="btn" onclick="deleteDistributor(${distributor.id})">Delete</button>
                `;
                adminDistributorList.appendChild(distributorItem);
            });
        }
        
        // Handle adding new soil
        function handleAddSoil(e) {
            e.preventDefault();
            
            if (!isAdmin) {
                showNotification('Admin access required', true);
                return;
            }
            
            const name = document.getElementById('soil-name').value;
            const description = document.getElementById('soil-description').value;
            const crops = document.getElementById('soil-crops').value;
            
            const newSoil = {
                id: soilData.length > 0 ? Math.max(...soilData.map(s => s.id)) + 1 : 1,
                name,
                description,
                crops
            };
            
            soilData.push(newSoil);
            updateLocalStorage();
            renderSoilList();
            renderAdminSoilList();
            
            showNotification('Soil type added successfully');
            
            // Clear form
            document.getElementById('add-soil-form').reset();
        }
        
        // Handle adding new distributor
        function handleAddDistributor(e) {
            e.preventDefault();
            
            if (!isAdmin) {
                showNotification('Admin access required', true);
                return;
            }
            
            const name = document.getElementById('distributor-name').value;
            const contact = document.getElementById('distributor-contact').value;
            const soils = document.getElementById('distributor-soils').value;
            
            const newDistributor = {
                id: distributorData.length > 0 ? Math.max(...distributorData.map(d => d.id)) + 1 : 1,
                name,
                contact,
                soils
            };
            
            distributorData.push(newDistributor);
            updateLocalStorage();
            renderDistributorList();
            renderAdminDistributorList();
            
            showNotification('Distributor added successfully');
            
            // Clear form
            document.getElementById('add-distributor-form').reset();
        }
        
        // Delete soil
        function deleteSoil(id) {
            if (!isAdmin) {
                showNotification('Admin access required', true);
                return;
            }
            
            const index = soilData.findIndex(soil => soil.id === id);
            if (index !== -1) {
                soilData.splice(index, 1);
                updateLocalStorage();
                renderSoilList();
                renderAdminSoilList();
                showNotification('Soil type deleted successfully');
            }
        }
        
        // Delete distributor
        function deleteDistributor(id) {
            if (!isAdmin) {
                showNotification('Admin access required', true);
                return;
            }
            
            const index = distributorData.findIndex(distributor => distributor.id === id);
            if (index !== -1) {
                distributorData.splice(index, 1);
                updateLocalStorage();
                renderDistributorList();
                renderAdminDistributorList();
                showNotification('Distributor deleted successfully');
            }
        }
        
        // Initialize the application when the DOM is loaded
        document.addEventListener('DOMContentLoaded', initApp);
  