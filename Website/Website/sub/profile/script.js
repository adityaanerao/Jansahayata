document.addEventListener('DOMContentLoaded', function() {
    // Edit Profile Button Functionality
    const editProfileBtn = document.getElementById('editProfileBtn');
    editProfileBtn.addEventListener('click', function() {
        alert('Edit profile functionality will be implemented here.\nThis would open a form to edit user details.');
    });

    // Download Button Functionality
    const downloadButtons = document.querySelectorAll('.download-btn');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function() {
            const documentName = this.parentElement.querySelector('h4').textContent;
            alert(`Downloading ${documentName}\nIn a real implementation, this would download the file.`);
        });
    });

    // Simulate loading user data (in a real app, this would come from an API)
    function loadUserData() {
        // In a real application, you would fetch this data from a server
        const userData = {
            name: "Rajesh Kumar",
            dob: "15/08/1985",
            gender: "Male",
            mobile: "+91 9876543210",
            email: "rajesh.kumar@example.com",
            address: "123, Gandhi Nagar, New Delhi - 110001",
            scheme: "Pradhan Mantri Awas Yojana",
            benefitAmount: "₹2,50,000",
            lastUpdated: "15 March 2023"
        };

        // Update the DOM with user data
        document.getElementById('userName').textContent = userData.name;
        document.getElementById('fullName').textContent = userData.name;
        document.getElementById('dob').textContent = userData.dob;
        document.getElementById('gender').textContent = userData.gender;
        document.getElementById('mobile').textContent = userData.mobile;
        document.getElementById('email').textContent = userData.email;
        document.getElementById('address').textContent = userData.address;
        document.getElementById('schemeName').textContent = userData.scheme;
        document.getElementById('benefitAmount').textContent = userData.benefitAmount;
        document.getElementById('lastUpdated').textContent = userData.lastUpdated;
    }

    // Profile Picture Upload Simulation
    const profilePicture = document.getElementById('profilePicture');
    profilePicture.addEventListener('click', function() {
        // In a real app, this would open a file picker
        const confirmUpload = confirm('Would you like to change your profile picture?');
        if (confirmUpload) {
            // Simulate getting a random new picture
            const randomId = Math.floor(Math.random() * 100);
            const newGender = Math.random() > 0.5 ? 'men' : 'women';
            this.src = `https://randomuser.me/api/portraits/${newGender}/${randomId}.jpg`;
            alert('Profile picture updated successfully!');
        }
    });

    // Initialize the page
    loadUserData();
});

// Scheme Application Functionality
const applySchemesBtn = document.getElementById('applySchemesBtn');
applySchemesBtn.addEventListener('click', function() {
    const selectedSchemes = [];
    const checkboxes = document.querySelectorAll('.scheme-list input[type="checkbox"]:checked');
    
    checkboxes.forEach(checkbox => {
        selectedSchemes.push(checkbox.nextElementSibling.textContent);
    });
    
    if (selectedSchemes.length === 0) {
        alert('Please select at least one scheme to apply.');
        return;
    }
    
    const confirmation = confirm(`You are applying for:\n\n${selectedSchemes.join('\n')}\n\nConfirm application?`);
    
    if (confirmation) {
        // In a real app, this would submit to a server
        alert('Application submitted successfully!\nOur team will contact you shortly.');
        
        // Reset checkboxes
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    }
});

// Add visual feedback when scheme items are checked
const schemeItems = document.querySelectorAll('.scheme-item');
schemeItems.forEach(item => {
    const checkbox = item.querySelector('input[type="checkbox"]');
    
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            item.style.backgroundColor = '#d6eaf8';
            item.style.boxShadow = '0 2px 8px rgba(52, 152, 219, 0.3)';
        } else {
            item.style.backgroundColor = 'var(--light-color)';
            item.style.boxShadow = 'none';
        }
    });
});
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection pool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Aditya',
    database: 'jansahayata',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// API endpoint to