// Form Navigation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('application-form');
    const steps = Array.from(document.querySelectorAll('.form-step'));
    let currentStep = 0;
    
    // Show first step initially
    steps[currentStep].classList.add('active');
    
    // Next button click handler
    document.querySelectorAll('.next-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Validate current step before proceeding
            if (validateStep(currentStep)) {
                steps[currentStep].classList.remove('active');
                currentStep++;
                steps[currentStep].classList.add('active');
                
                // If we're on the review step, update the review content
                if (currentStep === 2) {
                    updateReview();
                }
            }
        });
    });
    
    // Previous button click handler
    document.querySelectorAll('.prev-btn').forEach(button => {
        button.addEventListener('click', function() {
            steps[currentStep].classList.remove('active');
            currentStep--;
            steps[currentStep].classList.add('active');
        });
    });
    
    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Generate a random reference number
        const refNumber = 'MHJS-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
        document.getElementById('reference-number').textContent = refNumber;
        
        // Show success message
        steps[currentStep].classList.remove('active');
        currentStep++;
        steps[currentStep].classList.add('active');
        
        // You would typically send the form data to a server here
        console.log('Form submitted!');
    });
    
    // Print button handler
    document.querySelector('.print-btn')?.addEventListener('click', function() {
        window.print();
    });
    
    // Function to validate current step
    function validateStep(stepIndex) {
        const currentStep = steps[stepIndex];
        const inputs = currentStep.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = 'red';
                isValid = false;
            } else {
                input.style.borderColor = '#ddd';
            }
            
            // Check Aadhaar pattern (12 digits)
            if (input.id === 'aadhaar' && !/^\d{12}$/.test(input.value)) {
                alert('Aadhaar number must be 12 digits');
                isValid = false;
            }
            
            // Check mobile pattern (10 digits)
            if ((input.id === 'mobile' || input.id === 'emergency-number') && !/^\d{10}$/.test(input.value)) {
                alert('Mobile number must be 10 digits');
                isValid = false;
            }
            
            // Check pincode pattern (6 digits)
            if (input.id === 'pincode' && !/^\d{6}$/.test(input.value)) {
                alert('Pin code must be 6 digits');
                isValid = false;
            }
        });
        
        // For step 2, check at least one service is selected
        if (stepIndex === 1) {
            const services = currentStep.querySelectorAll('input[name="service"]:checked');
            if (services.length === 0) {
                alert('Please select at least one service');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    // Function to update review section
    function updateReview() {
        // Personal details
        const personalReview = document.getElementById('personal-review');
        personalReview.innerHTML = `
            <p><strong>Name:</strong> ${document.getElementById('full-name').value}</p>
            <p><strong>Gender:</strong> ${document.querySelector('input[name="gender"]:checked')?.value || 'Not specified'}</p>
            <p><strong>Date of Birth:</strong> ${document.getElementById('dob').value}</p>
            <p><strong>Aadhaar Number:</strong> ${document.getElementById('aadhaar').value}</p>
            <p><strong>Mobile:</strong> ${document.getElementById('mobile').value}</p>
            <p><strong>Email:</strong> ${document.getElementById('email').value || 'Not provided'}</p>
            <p><strong>Address:</strong> ${document.getElementById('address1').value}, ${document.getElementById('address2').value}, ${document.getElementById('district').value} - ${document.getElementById('pincode').value}</p>
        `;
        
        // Service details
        const serviceReview = document.getElementById('service-review');
        const selectedServices = Array.from(document.querySelectorAll('input[name="service"]:checked')).map(service => {
            if (service.value === 'other') {
                return `Other: ${document.getElementById('other-service').value}`;
            }
            return service.nextElementSibling.textContent.trim();
        }).join(', ');
        
        serviceReview.innerHTML = `
            <p><strong>Services Requested:</strong> ${selectedServices}</p>
            <p><strong>Preferred Date:</strong> ${document.getElementById('preferred-date').value}</p>
            <p><strong>Emergency Contact:</strong> ${document.getElementById('emergency-name').value} (${document.getElementById('emergency-number').value})</p>
        `;
        
        // Documents
        const documentsReview = document.getElementById('documents-review');
        const files = document.getElementById('documents').files;
        if (files.length > 0) {
            let filesList = '<ul>';
            for (let i = 0; i < files.length; i++) {
                filesList += `<li>${files[i].name}</li>`;
            }
            filesList += '</ul>';
            documentsReview.innerHTML = filesList;
        } else {
            documentsReview.innerHTML = '<p>No documents uploaded</p>';
        }
    }
});