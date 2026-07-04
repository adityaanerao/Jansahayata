document.addEventListener('DOMContentLoaded', function() {
    // Language translation setup
    const translations = {
        en: {
            // Header
            'header-title': 'JanSahayata Transportation & Mobility Solutions',
            'header-description': 'Empowering Commuters with Affordable & Accessible Mobility across Maharashtra',
            
            // About section
            'about-title': 'About JanSahayata',
            'about-text': 'JanSahayata is a Maharashtra Government initiative designed to provide affordable, efficient, and inclusive transportation solutions to all citizens. Our mission is to ensure seamless mobility for every resident of Maharashtra, with special focus on economically weaker sections, senior citizens, students, and differently-abled individuals.',
            'feature1': 'Subsidized public transport for low-income groups',
            'feature2': 'Last-mile connectivity (e-rickshaws, bicycles, shared autos)',
            'feature3': 'Special mobility services for senior citizens & differently-abled',
            'feature4': 'Digital integration for easy booking & real-time tracking',
            
            // Form
            'form-title': 'Application Form',
            'section1-title': 'Personal Details',
            'name-label': 'Full Name',
            'aadhaar-label': 'Aadhaar Number',
            'mobile-label': 'Mobile Number',
            'email-label': 'Email ID (if available)',
            'address-label': 'Address',
            
            'section2-title': 'Eligibility & Purpose',
            'category-label': 'Category',
            'low-income-label': 'Low-income commuter (Income < ₹25,000/month)',
            'senior-label': 'Senior citizen (Age 60+)',
            'disabled-label': 'Differently-abled (Attach certificate)',
            'student-label': 'Student (School/College)',
            'women-label': 'Women/Single working mother',
            'other-category-label': 'Other',
            'purpose-label': 'Purpose of Availing Service',
            'daily-label': 'Daily commute',
            'medical-label': 'Medical needs',
            'education-label': 'Education',
            'employment-label': 'Employment',
            'other-purpose-label': 'Other',
            
            'section3-title': 'Preferred Transportation Mode',
            'service-label': 'Select preferred service',
            'bus-pass-label': 'Subsidized bus/train pass (MSRTC/Local Transport)',
            'rickshaw-label': 'E-rickshaw/Shared auto subsidy',
            'bicycle-label': 'Free bicycle scheme (Students/Rural applicants)',
            'wheelchair-label': 'Wheelchair-accessible transport',
            'ev-label': 'EV subsidy for personal vehicle',
            'other-service-label': 'Other',
            
            'section4-title': 'Maharashtra Government\'s Transportation & Mobility Solutions Schemes (2025)',
            'schemes-description': 'Check schemes you wish to apply for alongside JanSahayata:',
            'msrtc-label': 'MSRTC Concessional Bus Pass (Students/Senior Citizens)',
            'metro-label': 'Mumbai Metro & Monorail Discounted Cards',
            'free-bicycle-label': 'Free Bicycle Scheme for Rural Students',
            'ev-scheme-label': 'Electric Vehicle (EV) Subsidy Policy 2025',
            'pmpml-label': 'PMPML/BEST Bus Discount Pass (Pune/Mumbai)',
            'aapli-label': 'Aapli Bus Nagpur Smart Pass',
            'cm-label': 'Chief Minister\'s Transport Subsidy for EWS',
            
            'documents-title': 'Required Documents',
            'documents-description': 'Please upload self-attested copies of the following documents:',
            'aadhaar-doc-label': 'Aadhaar Card',
            'residence-label': 'Proof of Residence (Ration Card/Electricity Bill)',
            'income-label': 'Income Certificate (If applying under low-income category)',
            'disability-doc-label': 'Disability Certificate (If applicable)',
            'student-doc-label': 'Student ID Card (For student schemes)',
            'photo-label': 'Passport-size Photograph',
            
            // Buttons
            'review-btn': 'Review Application',
            'reset-btn': 'Reset Form',
            'edit-btn': 'Edit Application',
            'submit-btn': 'Submit Application',
            'close-success': 'Close',
            
            // Review modal
            'review-title': 'Review Your Application',
            'review-personal-title': 'Personal Details',
            'review-eligibility-title': 'Eligibility & Purpose',
            'review-service-title': 'Preferred Services',
            'review-schemes-title': 'Government Schemes Selected',
            'review-docs-title': 'Documents Uploaded',
            
            // Success modal
            'success-title': 'Application Submitted Successfully!',
            'success-message': 'Thank you for applying to JanSahayata Transportation & Mobility Solutions. Your application reference number is:',
            'success-instruction': 'We will process your application and contact you within 7 working days. You can track your application status using the reference number.',
            
            // Footer
            'footer-text': '© 2025 JanSahayata Transportation & Mobility Solutions, Government of Maharashtra',
            'helpline': 'Helpline: 1800-123-4567',
            'email-contact': 'Email: jansahayata.transport@maharashtra.gov.in'
        },
        mr: {
            // Marathi translations would go here
            // (I've omitted them for brevity but would include them in actual implementation)
        },
        hi: {
            // Hindi translations would go here
        },
        kn: {
            // Kannada translations would go here
        }
    };

    // Language selector functionality
    const languageSelect = document.getElementById('language-select');
    languageSelect.addEventListener('change', function() {
        const selectedLanguage = this.value;
        updateLanguage(selectedLanguage);
    });

    function updateLanguage(lang) {
        const elements = document.querySelectorAll('[id]');
        elements.forEach(element => {
            const key = element.id;
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' && element.type !== 'button' && element.type !== 'submit') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
    }

    // Form validation and review functionality
    const form = document.getElementById('transport-form');
    const reviewBtn = document.getElementById('review-btn');
    const reviewModal = document.getElementById('review-modal');
    const successModal = document.getElementById('success-modal');
    const closeModal = document.querySelector('.close');
    const editBtn = document.getElementById('edit-btn');
    const submitBtn = document.getElementById('submit-btn');
    const closeSuccess = document.getElementById('close-success');

    reviewBtn.addEventListener('click', function() {
        if (form.checkValidity()) {
            populateReview();
            reviewModal.style.display = 'block';
        } else {
            form.reportValidity();
        }
    });

    closeModal.addEventListener('click', function() {
        reviewModal.style.display = 'none';
    });

    editBtn.addEventListener('click', function() {
        reviewModal.style.display = 'none';
    });

    submitBtn.addEventListener('click', function() {
        // In a real application, this would submit to a server
        reviewModal.style.display = 'none';
        
        // Generate a random reference number
        const refNumber = 'JST' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('reference-number').textContent = refNumber;
        
        successModal.style.display = 'block';
    });

    closeSuccess.addEventListener('click', function() {
        successModal.style.display = 'none';
        form.reset();
    });

    window.addEventListener('click', function(event) {
        if (event.target === reviewModal) {
            reviewModal.style.display = 'none';
        }
        if (event.target === successModal) {
            successModal.style.display = 'none';
            form.reset();
        }
    });

    function populateReview() {
        // Personal details
        const personalDetails = `
            <p><strong>Name:</strong> ${document.getElementById('full-name').value}</p>
            <p><strong>Aadhaar:</strong> ${document.getElementById('aadhaar').value}</p>
            <p><strong>Mobile:</strong> ${document.getElementById('mobile').value}</p>
            <p><strong>Email:</strong> ${document.getElementById('email').value || 'Not provided'}</p>
            <p><strong>Address:</strong> ${document.getElementById('street').value}, ${document.getElementById('city').value}, ${document.getElementById('district').value} - ${document.getElementById('pincode').value}</p>
        `;
        document.getElementById('review-personal').innerHTML = personalDetails;

        // Eligibility & purpose
        const categories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value).join(', ');
        const purpose = document.querySelector('input[name="purpose"]:checked').value;
        const purposeOther = document.getElementById('other-purpose-text').value;
        
        let eligibilityDetails = `
            <p><strong>Category:</strong> ${categories || 'Not selected'}</p>
            <p><strong>Purpose:</strong> ${purpose}${purposeOther && purpose === 'Other' ? ' (' + purposeOther + ')' : ''}</p>
        `;
        document.getElementById('review-eligibility').innerHTML = eligibilityDetails;

        // Preferred services
        const services = Array.from(document.querySelectorAll('input[name="service"]:checked')).map(cb => cb.value).join(', ');
        const serviceOther = document.getElementById('other-service-text').value;
        
        let serviceDetails = `
            <p><strong>Selected Services:</strong> ${services || 'Not selected'}${serviceOther && services.includes('Other') ? ' (' + serviceOther + ')' : ''}</p>
        `;
        document.getElementById('review-service').innerHTML = serviceDetails;

        // Government schemes
        const schemes = Array.from(document.querySelectorAll('input[name="schemes"]:checked')).map(cb => cb.value).join(', ');
        
        let schemesDetails = `
            <p><strong>Selected Schemes:</strong> ${schemes || 'None selected'}</p>
        `;
        document.getElementById('review-schemes').innerHTML = schemesDetails;

        // Documents
        let docsDetails = '';
        const docInputs = [
            { id: 'aadhaar-doc', label: 'Aadhaar Card' },
            { id: 'residence-doc', label: 'Proof of Residence' },
            { id: 'income-doc', label: 'Income Certificate' },
            { id: 'disability-doc', label: 'Disability Certificate' },
            { id: 'student-doc', label: 'Student ID Card' },
            { id: 'photo', label: 'Photograph' }
        ];

        docInputs.forEach(doc => {
            const input = document.getElementById(doc.id);
            if (input.files.length > 0) {
                docsDetails += `<p><strong>${doc.label}:</strong> ${input.files[0].name}</p>`;
            } else {
                docsDetails += `<p><strong>${doc.label}:</strong> Not uploaded</p>`;
            }
        });

        document.getElementById('review-docs').innerHTML = docsDetails;
    }

    // Other checkbox/radio button interactions
    document.getElementById('other-category').addEventListener('change', function() {
        document.getElementById('other-category-text').style.display = this.checked ? 'block' : 'none';
    });

    document.getElementById('other-purpose').addEventListener('change', function() {
        document.getElementById('other-purpose-text').style.display = this.checked ? 'block' : 'none';
    });

    document.getElementById('other-service').addEventListener('change', function() {
        document.getElementById('other-service-text').style.display = this.checked ? 'block' : 'none';
    });

    // Initialize
    updateLanguage('en');
});