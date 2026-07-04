// Form Validation and Review
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('waste-management-form');
    const reviewBtn = document.getElementById('review-btn');
    const reviewModal = document.getElementById('review-modal');
    const editBtn = document.getElementById('edit-btn');
    const submitBtn = document.getElementById('submit-btn');
    const closeModal = document.querySelector('.close');
    const successModal = document.getElementById('success-modal');
    const closeSuccess = document.getElementById('close-success');
    
    // Show review modal
    reviewBtn.addEventListener('click', function() {
        if (form.checkValidity()) {
            populateReview();
            reviewModal.style.display = 'block';
        } else {
            form.reportValidity();
        }
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        reviewModal.style.display = 'none';
    });
    
    // Edit application
    editBtn.addEventListener('click', function() {
        reviewModal.style.display = 'none';
    });
    
    // Submit application
    submitBtn.addEventListener('click', function() {
        reviewModal.style.display = 'none';
        successModal.style.display = 'block';
        form.reset();
    });
    
    // Close success modal
    closeSuccess.addEventListener('click', function() {
        successModal.style.display = 'none';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === reviewModal) {
            reviewModal.style.display = 'none';
        }
        if (event.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // Populate review content
    function populateReview() {
        const reviewContent = document.getElementById('review-content');
        reviewContent.innerHTML = '';
        
        // Applicant Details
        const applicantSection = document.createElement('div');
        applicantSection.className = 'review-item';
        applicantSection.innerHTML = `
            <h4>Applicant Details</h4>
            <p><strong>Name/Organization:</strong> ${document.getElementById('name').value}</p>
            <p><strong>Contact:</strong> ${document.getElementById('phone').value} | ${document.getElementById('email').value}</p>
            <p><strong>Address:</strong> ${document.getElementById('address').value}</p>
            <p><strong>City:</strong> ${document.getElementById('city').value}, <strong>District:</strong> ${document.getElementById('district').value}, <strong>Pincode:</strong> ${document.getElementById('pincode').value}</p>
            <p><strong>Entity Type:</strong> ${document.querySelector('input[name="entity"]:checked').parentElement.textContent.trim()}</p>
        `;
        reviewContent.appendChild(applicantSection);
        
        // Services Required
        const servicesSection = document.createElement('div');
        servicesSection.className = 'review-item';
        let servicesHTML = '<h4>Services Required</h4>';
        
        const selectedServices = Array.from(document.querySelectorAll('input[name="service"]:checked')).map(el => el.parentElement.textContent.trim());
        if (selectedServices.length > 0) {
            servicesHTML += '<ul>';
            selectedServices.forEach(service => {
                servicesHTML += `<li>${service}</li>`;
            });
            servicesHTML += '</ul>';
        }
        
        const otherService = document.getElementById('other-service').value;
        if (otherService) {
            servicesHTML += `<p><strong>Other Service:</strong> ${otherService}</p>`;
        }
        
        servicesSection.innerHTML = servicesHTML;
        reviewContent.appendChild(servicesSection);
        
        // Documents Uploaded
        const docsSection = document.createElement('div');
        docsSection.className = 'review-item';
        let docsHTML = '<h4>Documents Uploaded</h4><ul>';
        
        const docInputs = [
            { id: 'id-proof', label: 'Identity Proof' },
            { id: 'address-proof', label: 'Address Proof' },
            { id: 'waste-cert', label: 'Waste Generation Certificate' },
            { id: 'cto', label: 'CTO/NOC from MPCB' },
            { id: 'epr', label: 'EPR Authorization' },
            { id: 'previous', label: 'Previous Contracts' }
        ];
        
        docInputs.forEach(doc => {
            const input = document.getElementById(doc.id);
            if (input.files.length > 0) {
                docsHTML += `<li><strong>${doc.label}:</strong> ${input.files[0].name}</li>`;
            } else {
                docsHTML += `<li><strong>${doc.label}:</strong> Not provided</li>`;
            }
        });
        
        docsHTML += '</ul>';
        docsSection.innerHTML = docsHTML;
        reviewContent.appendChild(docsSection);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});