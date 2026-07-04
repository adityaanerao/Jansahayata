document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link and corresponding section
            this.classList.add('active');
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    });
    
    // Apply now button
    const applyBtn = document.querySelector('.apply-btn');
    if (applyBtn) {
        applyBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to apply section
            document.querySelector('nav a[data-section="apply"]').classList.add('active');
            document.getElementById('apply').classList.add('active');
            
            // Scroll to top
            window.scrollTo(0, 0);
        });
    }
    
    // Language switcher
    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const selectedLang = this.value;
            
            // Hide all language elements
            document.querySelectorAll('.lang-en, .lang-mr, .lang-hi, .lang-kn').forEach(el => {
                el.style.display = 'none';
            });
            
            // Show selected language elements
            document.querySelectorAll(`.lang-${selectedLang}`).forEach(el => {
                el.style.display = 'block';
            });
        });
    }
    
    // Form functionality
    const applicationForm = document.getElementById('application-form');
    const reviewBtn = document.getElementById('review-btn');
    const editBtn = document.getElementById('edit-btn');
    const submitBtn = document.getElementById('submit-btn');
    const reviewSection = document.getElementById('review');
    const applySection = document.getElementById('apply');
    const confirmationSection = document.getElementById('confirmation');
    
    // Same as permanent address checkbox
    const sameAsPermanentCheckbox = document.getElementById('same-as-permanent');
    const permanentAddress = document.getElementById('permanent-address');
    const currentAddress = document.getElementById('current-address');
    
    if (sameAsPermanentCheckbox && permanentAddress && currentAddress) {
        sameAsPermanentCheckbox.addEventListener('change', function() {
            if (this.checked) {
                currentAddress.value = permanentAddress.value;
                currentAddress.disabled = true;
            } else {
                currentAddress.disabled = false;
            }
        });
    }
    
    // Other course specification
    const otherCourseCheckbox = document.querySelector('input[name="course-pref"][value="Other"]');
    const otherCourseInput = document.querySelector('input[name="other-course-specify"]');
    
    if (otherCourseCheckbox && otherCourseInput) {
        otherCourseCheckbox.addEventListener('change', function() {
            otherCourseInput.disabled = !this.checked;
            if (!this.checked) {
                otherCourseInput.value = '';
            }
        });
    }
    
    // File upload display
    const fileInputs = [
        { input: 'aadhaar-upload', display: 'aadhaar-file-name' },
        { input: 'residence-upload', display: 'residence-file-name' },
        { input: 'photo-upload', display: 'photo-file-name' },
        { input: 'edu-cert-upload', display: 'edu-cert-file-name' },
        { input: 'income-cert-upload', display: 'income-cert-file-name' },
        { input: 'caste-cert-upload', display: 'caste-cert-file-name' },
        { input: 'bank-details-upload', display: 'bank-details-file-name' }
    ];
    
    fileInputs.forEach(item => {
        const input = document.getElementById(item.input);
        const display = document.getElementById(item.display);
        
        if (input && display) {
            input.addEventListener('change', function() {
                if (this.files.length > 0) {
                    display.textContent = this.files[0].name;
                } else {
                    display.textContent = '';
                }
            });
        }
    });
    
    // Review button functionality
    if (reviewBtn) {
        reviewBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (applicationForm.checkValidity()) {
                // Personal details
                const personalDetails = `
                    <div class="review-item"><strong>Full Name:</strong> ${document.getElementById('full-name').value}</div>
                    <div class="review-item"><strong>Father's/Husband's Name:</strong> ${document.getElementById('father-name').value}</div>
                    <div class="review-item"><strong>Date of Birth:</strong> ${document.getElementById('dob').value}</div>
                    <div class="review-item"><strong>Gender:</strong> ${document.querySelector('input[name="gender"]:checked').nextSibling.textContent.trim()}</div>
                    <div class="review-item"><strong>Aadhaar Number:</strong> ${document.getElementById('aadhaar').value}</div>
                    <div class="review-item"><strong>Mobile Number:</strong> ${document.getElementById('mobile').value}</div>
                    <div class="review-item"><strong>Email ID:</strong> ${document.getElementById('email').value || 'Not provided'}</div>
                    <div class="review-item"><strong>Permanent Address:</strong> ${document.getElementById('permanent-address').value}</div>
                    <div class="review-item"><strong>Current Address:</strong> ${document.getElementById('current-address').value || 'Same as permanent'}</div>
                    <div class="review-item"><strong>District:</strong> ${document.getElementById('district').value}</div>
                    <div class="review-item"><strong>Pin Code:</strong> ${document.getElementById('pincode').value}</div>
                `;
                
                document.getElementById('review-personal').innerHTML = personalDetails;
                
                // Educational qualification
                const educationDetails = `
                    <div class="review-item"><strong>10th:</strong> ${document.querySelector('input[name="10th-board"]').value} (${document.querySelector('input[name="10th-year"]').value}), ${document.querySelector('input[name="10th-percentage"]').value}</div>
                    <div class="review-item"><strong>12th:</strong> ${document.querySelector('input[name="12th-board"]').value || 'Not provided'} (${document.querySelector('input[name="12th-year"]').value || ''}), ${document.querySelector('input[name="12th-percentage"]').value || ''}</div>
                    ${document.querySelector('input[name="other-qualification"]').value ? 
                        `<div class="review-item"><strong>${document.querySelector('input[name="other-qualification"]').value}:</strong> ${document.querySelector('input[name="other-board"]').value} (${document.querySelector('input[name="other-year"]').value}), ${document.querySelector('input[name="other-percentage"]').value}</div>` : ''}
                `;
                
                document.getElementById('review-education').innerHTML = educationDetails;
                
                // Course preferences
                const selectedCourses = Array.from(document.querySelectorAll('input[name="course-pref"]:checked')).map(cb => {
                    if (cb.value === 'Other') {
                        return document.querySelector('input[name="other-course-specify"]').value;
                    }
                    return cb.nextSibling.textContent.trim();
                }).join(', ');
                
                document.getElementById('review-courses').innerHTML = `
                    <div class="review-item"><strong>Selected Courses:</strong> ${selectedCourses || 'None selected'}</div>
                `;
                
                // Employment and income
                document.getElementById('review-employment').innerHTML = `
                    <div class="review-item"><strong>Employment Status:</strong> ${document.querySelector('input[name="employment-status"]:checked').nextSibling.textContent.trim()}</div>
                    <div class="review-item"><strong>Annual Family Income:</strong> ₹${document.getElementById('annual-income').value}</div>
                    <div class="review-item"><strong>BPL Card No.:</strong> ${document.getElementById('bpl-card').value || 'Not provided'}</div>
                `;
                
                // Documents
                const documentItems = fileInputs.map(item => {
                    const fileName = document.getElementById(item.display).textContent;
                    if (fileName) {
                        const label = document.querySelector(`label[for="${item.input}"] .lang-en`).textContent;
                        return `<div class="review-item"><strong>${label}:</strong> ${fileName}</div>`;
                    }
                    return '';
                }).filter(item => item !== '').join('');
                
                document.getElementById('review-documents').innerHTML = documentItems || '<div class="review-item">No documents uploaded</div>';
                
                // Show review section
                applySection.classList.remove('active');
                reviewSection.classList.add('active');
                window.scrollTo(0, 0);
            } else {
                applicationForm.reportValidity();
            }
        });
    }
    
    // Edit button functionality
    if (editBtn) {
        editBtn.addEventListener('click', function(e) {
            e.preventDefault();
            reviewSection.classList.remove('active');
            applySection.classList.add('active');
            window.scrollTo(0, 0);
        });
    }
    
    // Submit button functionality
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Generate random application ID
            const appId = 'JAN' + Math.floor(100000 + Math.random() * 900000);
            document.getElementById('application-id').textContent = appId;
            document.getElementById('application-id-mr').textContent = appId;
            document.getElementById('application-id-hi').textContent = appId;
            document.getElementById('application-id-kn').textContent = appId;
            
            // Show confirmation section
            reviewSection.classList.remove('active');
            confirmationSection.classList.add('active');
            window.scrollTo(0, 0);
            
            // In a real application, you would submit the form data to a server here
            // For this demo, we're just showing the confirmation
        });
    }
    
    // Print button functionality
    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.print();
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, you would submit the form data to a server here
            alert('Thank you for your message! We will contact you soon.');
            this.reset();
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real application, you would submit the form data to a server here
            alert('Thank you for subscribing to our newsletter!');
            this.reset();
        });
    }
    
    // Initialize with English language
    if (languageSelect) {
        languageSelect.dispatchEvent(new Event('change'));
    }
});