document.addEventListener('DOMContentLoaded', function() {
    // Language selector functionality
    const languageBtn = document.getElementById('languageBtn');
    const languageDropdown = document.getElementById('languageDropdown');
    
    languageBtn.addEventListener('click', function() {
        languageDropdown.style.display = languageDropdown.style.display === 'block' ? 'none' : 'block';
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!languageBtn.contains(e.target) && !languageDropdown.contains(e.target)) {
            languageDropdown.style.display = 'none';
        }
    });
    
    // Language selection
    const languageLinks = document.querySelectorAll('.language-dropdown a');
    languageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            languageBtn.textContent = this.textContent;
            languageDropdown.style.display = 'none';
            // In a real implementation, you would change the language here
            console.log('Language changed to:', lang);
        });
    });
    
    // Form navigation
    const form = document.getElementById('applicationForm');
    const steps = document.querySelectorAll('.form-step');
    let currentStep = 0;
    
    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === stepIndex);
        });
    }
    
    document.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const currentStepElement = steps[currentStep];
            const inputs = currentStepElement.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value) {
                    input.style.borderColor = 'red';
                    isValid = false;
                } else {
                    input.style.borderColor = '#ddd';
                }
            });
            
            if (isValid) {
                if (currentStep === steps.length - 2) {
                    // On the review step, update the review content
                    updateReview();
                }
                currentStep++;
                showStep(currentStep);
            }
        });
    });
    
    document.querySelectorAll('.prev-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            currentStep--;
            showStep(currentStep);
        });
    });
    
    // Update review section
    function updateReview() {
        // Personal Information
        const personalInfo = `
            <p><strong>Name:</strong> ${document.getElementById('fullName').value}</p>
            <p><strong>Gender:</strong> ${document.querySelector('input[name="gender"]:checked').value}</p>
            <p><strong>Date of Birth:</strong> ${document.getElementById('dob').value}</p>
            <p><strong>Aadhaar Number:</strong> ${document.getElementById('aadhaar').value}</p>
            <p><strong>Mobile:</strong> ${document.getElementById('mobile').value}</p>
            <p><strong>Email:</strong> ${document.getElementById('email').value || 'Not provided'}</p>
            <p><strong>Address:</strong> ${document.getElementById('address').value}</p>
            <p><strong>District:</strong> ${document.getElementById('district').value}, <strong>Taluka:</strong> ${document.getElementById('taluka').value}</p>
            <p><strong>Village/City:</strong> ${document.getElementById('village').value}, <strong>Pincode:</strong> ${document.getElementById('pincode').value}</p>
        `;
        document.getElementById('personalReview').innerHTML = personalInfo;
        
        // Employment Details
        const category = document.querySelector('input[name="category"]:checked');
        const categoryValue = category.value === 'Other' ? document.getElementById('otherCategory').value : category.value;
        
        const assistance = [];
        document.querySelectorAll('input[name="assistance"]:checked').forEach(cb => {
            assistance.push(cb.value);
        });
        
        const sectors = [];
        document.querySelectorAll('input[name="sector"]:checked').forEach(cb => {
            if (cb.value === 'Other') {
                sectors.push(document.getElementById('otherSector').value);
            } else {
                sectors.push(cb.value);
            }
        });
        
        const employmentInfo = `
            <p><strong>Category:</strong> ${categoryValue}</p>
            <p><strong>Assistance Required:</strong> ${assistance.join(', ')}</p>
            <p><strong>Preferred Sector:</strong> ${sectors.join(', ')}</p>
            <p><strong>Monthly Income:</strong> ${document.getElementById('income').value || 'Not provided'}</p>
        `;
        document.getElementById('employmentReview').innerHTML = employmentInfo;
        
        // Documents
        const documentsInfo = `
            <p><strong>Aadhaar Card:</strong> ${document.getElementById('aadhaarFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>PAN Card:</strong> ${document.getElementById('panFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Ration Card:</strong> ${document.getElementById('rationFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Proof of Residence:</strong> ${document.getElementById('residenceFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Bank Details:</strong> ${document.getElementById('bankFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Photograph:</strong> ${document.getElementById('photoFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Caste Certificate:</strong> ${document.getElementById('casteFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Income Certificate:</strong> ${document.getElementById('incomeFile').files.length ? 'Uploaded' : 'Not uploaded'}</p>
            <p><strong>Business Plan:</strong> ${document.getElementById('businessPlan').files.length ? 'Uploaded' : 'Not uploaded'}</p>
        `;
        document.getElementById('documentsReview').innerHTML = documentsInfo;
    }
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!document.getElementById('declaration').checked) {
            alert('Please accept the declaration to proceed');
            return;
        }
        
        // Generate random reference number
        const refNumber = 'JSN' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('refNumber').textContent = refNumber;
        
        currentStep++;
        showStep(currentStep);
        
        // In a real implementation, you would submit the form data to a server here
        console.log('Form submitted with data:', {
            personalInfo: {
                name: document.getElementById('fullName').value,
                gender: document.querySelector('input[name="gender"]:checked').value,
                dob: document.getElementById('dob').value,
                aadhaar: document.getElementById('aadhaar').value,
                mobile: document.getElementById('mobile').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                district: document.getElementById('district').value,
                taluka: document.getElementById('taluka').value,
                village: document.getElementById('village').value,
                pincode: document.getElementById('pincode').value
            },
            employmentInfo: {
                category: document.querySelector('input[name="category"]:checked').value,
                assistance: Array.from(document.querySelectorAll('input[name="assistance"]:checked')).map(cb => cb.value),
                sectors: Array.from(document.querySelectorAll('input[name="sector"]:checked')).map(cb => cb.value),
                income: document.getElementById('income').value
            },
            documents: {
                aadhaar: document.getElementById('aadhaarFile').files.length ? 'Uploaded' : 'Not uploaded',
                pan: document.getElementById('panFile').files.length ? 'Uploaded' : 'Not uploaded',
                ration: document.getElementById('rationFile').files.length ? 'Uploaded' : 'Not uploaded',
                residence: document.getElementById('residenceFile').files.length ? 'Uploaded' : 'Not uploaded',
                bank: document.getElementById('bankFile').files.length ? 'Uploaded' : 'Not uploaded',
                photo: document.getElementById('photoFile').files.length ? 'Uploaded' : 'Not uploaded',
                caste: document.getElementById('casteFile').files.length ? 'Uploaded' : 'Not uploaded',
                incomeCert: document.getElementById('incomeFile').files.length ? 'Uploaded' : 'Not uploaded',
                businessPlan: document.getElementById('businessPlan').files.length ? 'Uploaded' : 'Not uploaded'
            }
        });
    });
    
    // New application button
    document.getElementById('newApplication').addEventListener('click', function(e) {
        e.preventDefault();
        form.reset();
        currentStep = 0;
        showStep(currentStep);
    });
    
    // Navigation smooth scrolling
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});