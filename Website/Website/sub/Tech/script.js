document.addEventListener('DOMContentLoaded', function() {
    // Language selection functionality
    const languageSelect = document.getElementById('language-select');
    
    languageSelect.addEventListener('change', function() {
        const selectedLanguage = this.value;
        // Hide all language elements
        document.querySelectorAll('[data-lang]').forEach(el => {
            el.style.display = 'none';
        });
        // Show elements for selected language
        document.querySelectorAll(`[data-lang="${selectedLanguage}"]`).forEach(el => {
            el.style.display = '';
        });
        
        // Special handling for select options
        if (selectedLanguage === 'en') {
            document.querySelector('#monthlyIncome option[selected]').textContent = 'Select Income Range';
        } else if (selectedLanguage === 'mr') {
            document.querySelector('#monthlyIncome option[selected]').textContent = 'उत्पन्न श्रेणी निवडा';
        } else if (selectedLanguage === 'hi') {
            document.querySelector('#monthlyIncome option[selected]').textContent = 'आय सीमा चुनें';
        } else if (selectedLanguage === 'kn') {
            document.querySelector('#monthlyIncome option[selected]').textContent = 'ಆದಾಯ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ';
        }
    });
    
    // Apply button functionality
    document.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' });
            document.getElementById('applicationForm').style.display = 'block';
        });
    });
    
    // Other purpose checkbox functionality
    const otherPurposeCheckbox = document.querySelector('input[name="purpose"][value="Other"]');
    const otherPurposeInput = document.getElementById('otherPurpose');
    
    otherPurposeCheckbox.addEventListener('change', function() {
        if (this.checked) {
            otherPurposeInput.style.display = 'inline-block';
            otherPurposeInput.required = true;
        } else {
            otherPurposeInput.style.display = 'none';
            otherPurposeInput.required = false;
            otherPurposeInput.value = '';
        }
    });
    
    // Form preview functionality
    const previewBtn = document.getElementById('previewBtn');
    const form = document.getElementById('mainForm');
    const reviewSection = document.getElementById('reviewSection');
    
    previewBtn.addEventListener('click', function() {
        if (form.checkValidity()) {
            // Populate review section with form data
            document.getElementById('reviewFullName').textContent = document.getElementById('fullName').value;
            document.getElementById('reviewContactNumber').textContent = document.getElementById('contactNumber').value;
            document.getElementById('reviewEmail').textContent = document.getElementById('email').value || 'N/A';
            
            const areaType = document.getElementById('areaType').value;
            const city = document.getElementById('city').value;
            const district = document.getElementById('district').value;
            const pincode = document.getElementById('pincode').value;
            document.getElementById('reviewAddress').textContent = `${areaType}, ${city}, ${district} - ${pincode}`;
            
            document.getElementById('reviewAge').textContent = document.getElementById('age').value;
            document.getElementById('reviewGender').textContent = document.querySelector('input[name="gender"]:checked').value;
            document.getElementById('reviewOccupation').textContent = document.getElementById('occupation').value;
            document.getElementById('reviewMonthlyIncome').textContent = document.getElementById('monthlyIncome').value;
            
            // Populate purpose of application
            const purposeList = document.getElementById('reviewPurpose');
            purposeList.innerHTML = '';
            const purposes = document.querySelectorAll('input[name="purpose"]:checked');
            
            purposes.forEach(purpose => {
                const li = document.createElement('li');
                if (purpose.value === 'Other') {
                    li.textContent = `Other: ${document.getElementById('otherPurpose').value}`;
                } else {
                    li.textContent = purpose.value;
                }
                purposeList.appendChild(li);
            });
            
            // Populate government schemes
            const govtSchemeList = document.getElementById('reviewGovtSchemes');
            govtSchemeList.innerHTML = '';
            const govtSchemes = document.querySelectorAll('input[name="govtScheme"]:checked');
            
            if (govtSchemes.length > 0) {
                govtSchemes.forEach(scheme => {
                    const li = document.createElement('li');
                    li.textContent = scheme.value;
                    govtSchemeList.appendChild(li);
                });
            } else {
                const li = document.createElement('li');
                li.textContent = 'None selected';
                govtSchemeList.appendChild(li);
            }
            
            // Populate uploaded documents
            const documentsList = document.getElementById('reviewDocuments');
            documentsList.innerHTML = '';
            
            const aadhaarFile = document.getElementById('aadhaarUpload').files[0];
            const residenceFile = document.getElementById('residenceProofUpload').files[0];
            const incomeFile = document.getElementById('incomeCertificateUpload').files[0];
            const photoFile = document.getElementById('photoUpload').files[0];
            const bankFile = document.getElementById('bankDetailsUpload').files[0];
            
            if (aadhaarFile) {
                const li = document.createElement('li');
                li.textContent = `Aadhaar Card: ${aadhaarFile.name}`;
                documentsList.appendChild(li);
            }
            
            if (residenceFile) {
                const li = document.createElement('li');
                li.textContent = `Proof of Residence: ${residenceFile.name}`;
                documentsList.appendChild(li);
            }
            
            if (incomeFile) {
                const li = document.createElement('li');
                li.textContent = `Income Certificate: ${incomeFile.name}`;
                documentsList.appendChild(li);
            }
            
            if (photoFile) {
                const li = document.createElement('li');
                li.textContent = `Passport Photo: ${photoFile.name}`;
                documentsList.appendChild(li);
            }
            
            if (bankFile) {
                const li = document.createElement('li');
                li.textContent = `Bank Details: ${bankFile.name}`;
                documentsList.appendChild(li);
            }
            
            // Show review section and hide form
            form.style.display = 'none';
            reviewSection.style.display = 'block';
            reviewSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            form.reportValidity();
        }
    });
    
    // Edit button functionality
    const editBtn = document.getElementById('editBtn');
    editBtn.addEventListener('click', function() {
        reviewSection.style.display = 'none';
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Form submission functionality
    const submitBtn = document.getElementById('submitBtn');
    const confirmationSection = document.getElementById('confirmationSection');
    
    submitBtn.addEventListener('click', function() {
        // Generate random application ID
        const applicationId = 'JSTI-' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('applicationId').textContent = applicationId;
        
        // Show confirmation and hide review section
        reviewSection.style.display = 'none';
        confirmationSection.style.display = 'block';
        confirmationSection.scrollIntoView({ behavior: 'smooth' });
        
        // In a real application, you would send the form data to a server here
        // For this demo, we're just showing the confirmation
    });
    
    // New application button functionality
    const newApplicationBtn = document.getElementById('newApplicationBtn');
    newApplicationBtn.addEventListener('click', function() {
        // Reset form and show it again
        form.reset();
        confirmationSection.style.display = 'none';
        form.style.display = 'block';
        form.scrollIntoView({ behavior: 'smooth' });
    });
});