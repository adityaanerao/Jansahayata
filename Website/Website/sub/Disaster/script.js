// Language translations
const translations = {
    en: {
        // Header
        "header-title": "JanSahayata Disaster Preparedness & Response",
        "nav-about": "About",
        "nav-schemes": "Government Schemes",
        "nav-apply": "Apply Now",
        "nav-contact": "Contact",
        
        // About Section
        "about-title": "About JanSahayata",
        "about-content": "JanSahayata is a community-driven initiative aimed at enhancing disaster preparedness and response capabilities in vulnerable regions. The program focuses on Disaster Risk Reduction (DRR) through awareness campaigns and training, Emergency Response Coordination with local authorities and NGOs, Rehabilitation & Recovery Support for affected communities, and Resource Mobilization for quick relief distribution.",
        "about-content2": "The program collaborates with government agencies, volunteers, and international organizations to ensure timely and effective disaster management.",
        
        // Schemes Section
        "schemes-title": "Maharashtra Government's Disaster Preparedness & Response Schemes (2025)",
        "scheme1-title": "1. Aapda Rahat Yojana",
        "scheme1-desc": "Purpose: Financial aid for flood, cyclone, and earthquake victims.",
        "scheme1-benefits": "Benefits:",
        "scheme1-benefit1": "₹50,000 for fully damaged houses.",
        "scheme1-benefit2": "₹10,000 for partially damaged houses.",
        "scheme1-benefit3": "Crop loss compensation up to ₹25,000 per hectare.",
        "scheme2-title": "2. Maharashtra Emergency Earthquake Rehabilitation Program (MEERP)",
        "scheme2-desc": "Purpose: Reconstruction support in earthquake-prone zones.",
        "scheme2-benefits": "Benefits:",
        "scheme2-benefit1": "Low-interest loans for rebuilding homes.",
        "scheme2-benefit2": "Free structural safety audits.",
        "scheme3-title": "3. Fire Safety & Mitigation Scheme",
        "scheme3-desc": "Purpose: Prevent fire-related disasters in urban slums & rural areas.",
        "scheme3-benefits": "Benefits:",
        "scheme3-benefit1": "Free fire extinguishers for high-risk communities.",
        "scheme3-benefit2": "Training for local fire volunteers.",
        "scheme4-title": "4. Drought Mitigation & Water Conservation Scheme",
        "scheme4-desc": "Purpose: Support farmers and villages facing water scarcity.",
        "scheme4-benefits": "Benefits:",
        "scheme4-benefit1": "Subsidized drip irrigation systems.",
        "scheme4-benefit2": "₹15,000 aid for drought-affected farmers.",
        "scheme5-title": "5. Cyclone & Tsunami Preparedness Initiative",
        "scheme5-desc": "Purpose: Coastal area resilience programs.",
        "scheme5-benefits": "Benefits:",
        "scheme5-benefit1": "Free early warning systems.",
        "scheme5-benefit2": "Evacuation route maps & shelters.",
        "scheme-apply-info": "How to Apply for Govt Schemes?",
        "scheme-apply-link": "Visit https://mahaonline.gov.in",
        "scheme-contact-info": "Contact District Disaster Management Office",
        
        // Application Form
        "apply-title": "Application Form",
        "section1-title": "1. Personal Details",
        "full-name-label": "Full Name:",
        "contact-number-label": "Contact Number:",
        "email-label": "Email ID:",
        "address-label": "Address:",
        "aadhaar-label": "Aadhaar Number:",
        "occupation-label": "Occupation:",
        "section2-title": "2. Purpose of Application",
        "purpose-volunteer-label": "Volunteer Registration (For disaster response & awareness programs)",
        "purpose-relief-label": "Relief Assistance Request (Financial aid, shelter, medical help)",
        "purpose-training-label": "Training & Awareness Program Participation (Workshops on disaster preparedness)",
        "purpose-donation-label": "Donation/Resource Contribution (Funds, food, medicines, equipment)",
        "section3-title": "3. Disaster-Related Information (If applying for relief)",
        "disaster-type-label": "Type of Disaster:",
        "disaster-flood": "Flood",
        "disaster-earthquake": "Earthquake",
        "disaster-cyclone": "Cyclone",
        "disaster-fire": "Fire",
        "disaster-drought": "Drought",
        "disaster-other": "Other",
        "location-label": "Location Affected:",
        "damage-details-label": "Damage Details:",
        "section4-title": "4. Required Documents",
        "id-proof-label": "Identity Proof (Aadhaar Card/Voter ID/Passport):",
        "address-proof-label": "Address Proof (Electricity Bill/Ration Card):",
        "disaster-proof-label": "Disaster Impact Proof (Photos/Police Report/Tehsildar Certificate):",
        "bank-details-label": "Bank Account Details (For direct benefit transfer):",
        "medical-certificate-label": "Medical Certificate (If seeking health-related aid):",
        "section5-title": "5. Declaration",
        "declaration-text": "I hereby declare that the information provided is true and accurate. I understand that false information may lead to disqualification from assistance.",
        "declaration-agree-label": "I agree to the above declaration",
        "review-btn": "Review Application",
        "reset-btn": "Reset Form",
        
        // Review Modal
        "review-title": "Review Your Application",
        "edit-btn": "Edit Application",
        "submit-btn": "Submit Application",
        
        // Confirmation Modal
        "confirmation-title": "Application Submitted Successfully!",
        "confirmation-message": "Thank you for your application. We will review your information and contact you soon.",
        "close-confirmation-btn": "Close",
        
        // Contact Section
        "contact-title": "Contact Information",
        "emergency-title": "Emergency Helplines",
        "helpline1": "Maharashtra Disaster Helpline: 1070 / 022-22027990",
        "helpline2": "National Disaster Response Force (NDRF): 011-24363260",
        "submission-title": "Submission Process",
        "online-submission": "Online: Upload form & documents at www.jansahayata.gov.in",
        "offline-submission": "Offline: Submit at nearest JanSeva Kendra or District Disaster Control Room",
        "note-text": "Note: This form is part of JanSahayata's initiative to streamline disaster response. For real-time updates, follow @MaharashtraDisasterMgmt on social media.",
        
        // Footer
        "footer-text": "© 2025 JanSahayata Disaster Preparedness & Response. All rights reserved."
    },
    mr: {
        // Marathi translations would go here
        // (I'm omitting the full translations for brevity, but in a real implementation, all text would be translated)
    },
    hi: {
        // Hindi translations would go here
    },
    kn: {
        // Kannada translations would go here
    }
};

// Language switcher functionality
document.getElementById('language-select').addEventListener('change', function() {
    const lang = this.value;
    changeLanguage(lang);
});

function changeLanguage(lang) {
    // Get all elements with data-translate attribute
    const elements = document.querySelectorAll('[id]');
    
    elements.forEach(element => {
        const key = element.id;
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' && element.type === 'text' || 
                element.tagName === 'INPUT' && element.type === 'tel' || 
                element.tagName === 'INPUT' && element.type === 'email' || 
                element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === 'LABEL') {
                element.textContent = translations[lang][key];
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

// Form Review Functionality
document.getElementById('review-btn').addEventListener('click', function() {
    reviewApplication();
});

function reviewApplication() {
    const form = document.getElementById('application-form');
    const reviewContent = document.getElementById('review-content');
    
    // Clear previous review content
    reviewContent.innerHTML = '';
    
    // Personal Details
    addReviewSection(reviewContent, 'Personal Details', [
        { label: 'Full Name', value: document.getElementById('full-name').value },
        { label: 'Contact Number', value: document.getElementById('contact-number').value },
        { label: 'Email ID', value: document.getElementById('email').value || 'Not provided' },
        { label: 'Address', value: document.getElementById('address').value },
        { label: 'Aadhaar Number', value: document.getElementById('aadhaar').value },
        { label: 'Occupation', value: document.getElementById('occupation').value || 'Not provided' }
    ]);
    
    // Purpose of Application
    const purposes = [];
    if (document.getElementById('purpose-volunteer').checked) purposes.push('Volunteer Registration');
    if (document.getElementById('purpose-relief').checked) purposes.push('Relief Assistance Request');
    if (document.getElementById('purpose-training').checked) purposes.push('Training Participation');
    if (document.getElementById('purpose-donation').checked) purposes.push('Donation/Resource Contribution');
    
    addReviewSection(reviewContent, 'Purpose of Application', [
        { label: 'Selected Purposes', value: purposes.length > 0 ? purposes.join(', ') : 'Not specified' }
    ]);
    
    // Disaster-Related Information
    const disasterType = document.getElementById('disaster-type').value;
    if (disasterType) {
        addReviewSection(reviewContent, 'Disaster-Related Information', [
            { label: 'Type of Disaster', value: document.getElementById('disaster-type').options[document.getElementById('disaster-type').selectedIndex].text },
            { label: 'Location Affected', value: document.getElementById('location').value },
            { label: 'Damage Details', value: document.getElementById('damage-details').value || 'Not provided' }
        ]);
    }
    
    // Required Documents
    const documents = [];
    if (document.getElementById('id-proof').files.length > 0) documents.push('Identity Proof uploaded');
    if (document.getElementById('address-proof').files.length > 0) documents.push('Address Proof uploaded');
    if (document.getElementById('disaster-proof').files.length > 0) documents.push('Disaster Impact Proof uploaded');
    if (document.getElementById('bank-details').files.length > 0) documents.push('Bank Details uploaded');
    if (document.getElementById('medical-certificate').files.length > 0) documents.push('Medical Certificate uploaded');
    
    addReviewSection(reviewContent, 'Required Documents', [
        { label: 'Uploaded Documents', value: documents.length > 0 ? documents.join(', ') : 'No documents uploaded yet' }
    ]);
    
    // Declaration
    addReviewSection(reviewContent, 'Declaration', [
        { label: 'Agreement', value: document.getElementById('declaration-agree').checked ? 'Agreed' : 'Not agreed' }
    ]);
    
    // Show the review modal
    document.getElementById('review-modal').style.display = 'block';
}

function addReviewSection(container, title, items) {
    const section = document.createElement('div');
    section.className = 'review-item';
    
    const titleElement = document.createElement('h4');
    titleElement.textContent = title;
    section.appendChild(titleElement);
    
    items.forEach(item => {
        const itemElement = document.createElement('p');
        itemElement.innerHTML = `<strong>${item.label}:</strong> ${item.value}`;
        section.appendChild(itemElement);
    });
    
    container.appendChild(section);
}

// Modal functionality
document.querySelector('.close-btn').addEventListener('click', function() {
    document.getElementById('review-modal').style.display = 'none';
});

document.getElementById('edit-btn').addEventListener('click', function() {
    document.getElementById('review-modal').style.display = 'none';
});

document.getElementById('submit-btn').addEventListener('click', function() {
    // In a real application, this would submit the form to a server
    document.getElementById('review-modal').style.display = 'none';
    document.getElementById('confirmation-modal').style.display = 'block';
});

document.getElementById('close-confirmation-btn').addEventListener('click', function() {
    document.getElementById('confirmation-modal').style.display = 'none';
    document.getElementById('application-form').reset();
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

// Initialize with English language
changeLanguage('en');