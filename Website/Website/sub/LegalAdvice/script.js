// Form Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Form step navigation
    const steps = document.querySelectorAll('.form-step');
    let currentStep = 0;
    
    // Show first step
    showStep(currentStep);
    
    // Next button click handlers
    document.getElementById('next1-btn').addEventListener('click', function() {
        if (validateStep(0)) {
            currentStep++;
            showStep(currentStep);
        }
    });
    
    document.getElementById('next2-btn').addEventListener('click', function() {
        if (validateStep(1)) {
            currentStep++;
            showStep(currentStep);
        }
    });
    
    document.getElementById('next3-btn').addEventListener('click', function() {
        if (validateStep(2)) {
            currentStep++;
            updateReviewSection();
            showStep(currentStep);
        }
    });
    
    // Previous button click handlers
    document.getElementById('prev2-btn').addEventListener('click', function() {
        currentStep--;
        showStep(currentStep);
    });
    
    document.getElementById('prev3-btn').addEventListener('click', function() {
        currentStep--;
        showStep(currentStep);
    });
    
    document.getElementById('prev4-btn').addEventListener('click', function() {
        currentStep--;
        showStep(currentStep);
    });
    
    // New application button
    document.getElementById('new-application-btn').addEventListener('click', function() {
        document.getElementById('application-form').reset();
        currentStep = 0;
        showStep(currentStep);
        document.getElementById('uploaded-files').innerHTML = '';
    });
    
    // Show/hide authority details based on radio selection
    document.querySelectorAll('input[name="approached"]').forEach(radio => {
        radio.addEventListener('change', function() {
            document.getElementById('authority-details-group').style.display = 
                this.value === 'Yes' ? 'block' : 'none';
        });
    });
    
    // Show/hide scheme details based on radio selection
    document.querySelectorAll('input[name="scheme"]').forEach(radio => {
        radio.addEventListener('change', function() {
            document.getElementById('scheme-details-group').style.display = 
                this.value === 'Yes' ? 'block' : 'none';
        });
    });
    
    // Form submission
    document.getElementById('application-form').addEventListener('submit', function(e) {
        e.preventDefault();
        currentStep++;
        showStep(currentStep);
        generateApplicationId();
    });
    
    // Language selector functionality
    document.getElementById('language-select').addEventListener('change', function() {
        changeLanguage(this.value);
    });
    
    // File upload display
    document.getElementById('document-upload').addEventListener('change', function() {
        displayUploadedFiles(this.files);
    });
});

function showStep(stepIndex) {
    document.querySelectorAll('.form-step').forEach((step, index) => {
        step.classList.toggle('active', index === stepIndex);
    });
    
    // Scroll to form section when navigating steps
    if (stepIndex > 0) {
        document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
    }
}

function validateStep(stepIndex) {
    let isValid = true;
    const currentStep = document.querySelectorAll('.form-step')[stepIndex];
    
    // Validate required fields in current step
    const requiredFields = currentStep.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!field.value) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    // Special validation for checkboxes in step 2 (issue type)
    if (stepIndex === 1) {
        const issueCheckboxes = document.querySelectorAll('input[name="issue"]:checked');
        if (issueCheckboxes.length === 0) {
            alert('Please select at least one type of legal issue');
            isValid = false;
        }
    }
    
    // Special validation for documents in step 3
    if (stepIndex === 2) {
        const documentCheckboxes = document.querySelectorAll('input[name="documents"]:checked');
        if (documentCheckboxes.length === 0) {
            alert('Please select at least one document you are submitting');
            isValid = false;
        }
    }
    
    return isValid;
}

function updateReviewSection() {
    // Personal Details
    document.getElementById('personal-review').innerHTML = `
        <p><strong>Name:</strong> ${document.getElementById('full-name').value}</p>
        <p><strong>Gender:</strong> ${document.querySelector('input[name="gender"]:checked').value}</p>
        <p><strong>Age:</strong> ${document.getElementById('age').value}</p>
        <p><strong>Contact:</strong> ${document.getElementById('contact').value}</p>
        <p><strong>Email:</strong> ${document.getElementById('email').value || 'Not provided'}</p>
        <p><strong>Address:</strong> ${document.getElementById('address').value}</p>
        <p><strong>Aadhaar:</strong> ${document.getElementById('aadhaar').value}</p>
        <p><strong>Annual Income:</strong> ₹${document.getElementById('income').value}</p>
    `;
    
    // Issue Details
    let issues = [];
    document.querySelectorAll('input[name="issue"]:checked').forEach(checkbox => {
        issues.push(checkbox.value);
    });
    
    document.getElementById('issue-review').innerHTML = `
        <p><strong>Type of Issue:</strong> ${issues.join(', ')}</p>
        <p><strong>Description:</strong> ${document.getElementById('issue-desc').value}</p>
        <p><strong>Approached Authority Before:</strong> ${document.querySelector('input[name="approached"]:checked').value}</p>
        ${document.querySelector('input[name="approached"]:checked').value === 'Yes' ? 
            `<p><strong>Authority Details:</strong> ${document.getElementById('authority-details').value}</p>` : ''}
    `;
    
    // Scheme & Documents
    let selectedDocs = [];
    document.querySelectorAll('input[name="documents"]:checked').forEach(checkbox => {
        selectedDocs.push(checkbox.value);
    });
    
    document.getElementById('scheme-review').innerHTML = `
        <p><strong>Applying under government scheme:</strong> ${document.querySelector('input[name="scheme"]:checked').value}</p>
        ${document.querySelector('input[name="scheme"]:checked').value === 'Yes' ? 
            `<p><strong>Scheme Name:</strong> ${document.getElementById('scheme-details').value}</p>` : ''}
        <p><strong>Documents Submitted:</strong> ${selectedDocs.join(', ')}</p>
    `;
}

function displayUploadedFiles(files) {
    const uploadedFilesDiv = document.getElementById('uploaded-files');
    uploadedFilesDiv.innerHTML = '';
    
    if (files.length > 0) {
        const list = document.createElement('ul');
        for (let i = 0; i < files.length; i++) {
            const item = document.createElement('li');
            item.textContent = files[i].name;
            list.appendChild(item);
        }
        uploadedFilesDiv.appendChild(list);
    } else {
        uploadedFilesDiv.innerHTML = '<p>No files uploaded yet</p>';
    }
}

function generateApplicationId() {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('application-id').textContent = randomId;
}

// Language translation functionality
const translations = {
    en: {
        "hero-title": "Free Legal Advice & Property Rights Assistance",
        "hero-text": "JanSahayata provides free legal support for property disputes, inheritance claims, and tenant rights across Maharashtra.",
        "apply-now-btn": "Apply Now",
        "about-title": "About JanSahayata",
        "about-text-1": "JanSahayata is a community-driven initiative aimed at providing free legal advice and assistance to individuals regarding property rights, land disputes, inheritance laws, tenancy issues, and other civil legal matters.",
        "about-text-2": "Our program connects beneficiaries with legal experts, paralegals, and government schemes to ensure justice and fair resolution of property-related conflicts across Maharashtra.",
        "schemes-title": "Maharashtra Government Schemes (2025)",
        "scheme1-title": "MSLSA Free Legal Aid",
        "scheme1-desc": "Free legal assistance for marginalized groups through Maharashtra State Legal Services Authority.",
        "scheme1-link": "Visit Website",
        "scheme2-title": "E-Daakhil Portal",
        "scheme2-desc": "Online property dispute filing system for all citizens.",
        "scheme2-link": "Visit Website",
        "scheme3-title": "Maha Bhulekh",
        "scheme3-desc": "Digital land records (7/12 extract) for landowners.",
        "scheme3-link": "Visit Website",
        "form-title": "Application Form",
        "step1-title": "Personal Details",
        "name-label": "Full Name",
        "gender-label": "Gender",
        "male-option": "Male",
        "female-option": "Female",
        "other-option": "Other",
        "age-label": "Age",
        "contact-label": "Contact Number",
        "email-label": "Email (optional)",
        "address-label": "Residential Address",
        "aadhaar-label": "Aadhaar Number",
        "income-label": "Annual Income (₹)",
        "next1-btn": "Next",
        "step2-title": "Legal Issue Details",
        "issue-label": "Type of Legal Issue",
        "land-option": "Land Dispute",
        "inheritance-option": "Inheritance Claim",
        "tenant-option": "Tenant Rights",
        "fraud-option": "Property Fraud",
        "acquisition-option": "Land Acquisition",
        "eviction-option": "Illegal Eviction",
        "issue-desc-label": "Brief Description of the Issue",
        "approached-label": "Have you approached any authority before?",
        "yes-option": "Yes",
        "no-option": "No",
        "authority-label": "Details of Authority Approached",
        "prev2-btn": "Previous",
        "next2-btn": "Next",
        "step3-title": "Government Schemes & Documents",
        "scheme-label": "Are you applying under any government scheme?",
        "scheme-yes": "Yes",
        "scheme-no": "No",
        "scheme-details-label": "Specify Scheme Name",
        "documents-label": "Required Documents (Upload clear scans/photos)",
        "aadhaar-doc": "Aadhaar Card (Copy)",
        "property-doc": "Property Documents (7/12 Extract, Sale Deed)",
        "residence-doc": "Proof of Residence (Voter ID/Electricity Bill)",
        "income-doc": "Income Certificate (if applicable)",
        "court-doc": "Any Court Notice/Previous Legal Complaint",
        "upload-label": "Upload Documents (PDF/JPEG/PNG)",
        "prev3-btn": "Previous",
        "next3-btn": "Review Application",
        "review-title": "Review Your Application",
        "personal-review-title": "Personal Details",
        "issue-review-title": "Issue Details",
        "scheme-review-title": "Scheme & Documents",
        "uploaded-files-title": "Uploaded Documents",
        "declaration-text": "I declare that all information provided is true to the best of my knowledge. I authorize JanSahayata to verify my documents and seek legal assistance on my behalf.",
        "prev4-btn": "Previous",
        "submit-btn": "Submit Application",
        "success-title": "Application Submitted Successfully!",
        "success-text": "Thank you for applying to JanSahayata. Your application ID is",
        "new-application-btn": "Start New Application",
        "footer-text": "© 2025 JanSahayata Community Legal Advice. All rights reserved.",
        "contact-text": "Helpline: XXXX-XXXXXX | Email: help@jansahayata.org"
    },
    mr: {
        "hero-title": "मोफत कायदेशीर सल्ला आणि मालमत्ता हक्क सहाय्य",
        "hero-text": "जनसहायता महाराष्ट्रभर मालमत्ता विवाद, वारसा दावे आणि भाडेकरू हक्कांसाठी मोफत कायदेशीर सहाय्य पुरवते.",
        "apply-now-btn": "अर्ज करा",
        "about-title": "जनसहायता बद्दल",
        "about-text-1": "जनसहायता ही एक समुदाय-चालित पहिल आहे जी मालमत्ता हक्क, जमीन विवाद, वारसा कायदे, भाडेकरू समस्या आणि इतर नागरी कायदेशीर बाबींवर मोफत सल्ला आणि सहाय्य पुरवते.",
        "about-text-2": "आमचा कार्यक्रम लाभार्थ्यांना कायदेशीर तज्ञ, पॅरालीगल्स आणि सरकारी योजनांशी जोडतो जेणेकरून मालमत्तेशी संबंधित विवादांचे न्याय्य निराकरण होईल.",
        "schemes-title": "महाराष्ट्र सरकारच्या योजना (२०२५)",
        "scheme1-title": "एमएसएलएसए मोफत कायदेशीर सहाय्य",
        "scheme1-desc": "महाराष्ट्र राज्य कायदेशीर सेवा प्राधिकरणाद्वारे दुर्बल घटकांसाठी मोफत कायदेशीर सहाय्य.",
        "scheme1-link": "संकेतस्थळ भेट द्या",
        "scheme2-title": "ई-दाखील पोर्टल",
        "scheme2-desc": "सर्व नागरिकांसाठी ऑनलाइन मालमत्ता विवाद दाखल करण्याची प्रणाली.",
        "scheme2-link": "संकेतस्थळ भेट द्या",
        "scheme3-title": "महा भूलेख",
        "scheme3-desc": "जमीन मालकांसाठी डिजिटल जमीन नोंदी (७/१२ उतारा).",
        "scheme3-link": "संकेतस्थळ भेट द्या",
        "form-title": "अर्ज फॉर्म",
        "step1-title": "वैयक्तिक तपशील",
        "name-label": "पूर्ण नाव",
        "gender-label": "लिंग",
        "male-option": "पुरुष",
        "female-option": "स्त्री",
        "other-option": "इतर",
        "age-label": "वय",
        "contact-label": "संपर्क क्रमांक",
        "email-label": "ईमेल (पर्यायी)",
        "address-label": "राहण्याचा पत्ता",
        "aadhaar-label": "आधार क्रमांक",
        "income-label": "वार्षिक उत्पन्न (₹)",
        "next1-btn": "पुढे",
        "step2-title": "कायदेशीर समस्येचे तपशील",
        "issue-label": "कायदेशीर समस्येचा प्रकार",
        "land-option": "जमीन विवाद",
        "inheritance-option": "वारसा दावा",
        "tenant-option": "भाडेकरू हक्क",
        "fraud-option": "मालमत्ता फसवणूक",
        "acquisition-option": "जमीन अधिग्रहण",
        "eviction-option": "बेकायदेशीर हकालपट्टी",
        "issue-desc-label": "समस्येचे संक्षिप्त वर्णन",
        "approached-label": "तुम्ही आधी कोणत्याही अधिकाऱ्याकडे संपर्क केला आहे का?",
        "yes-option": "होय",
        "no-option": "नाही",
        "authority-label": "संपर्क केलेल्या अधिकाऱ्याचे तपशील",
        "prev2-btn": "मागे",
        "next2-btn": "पुढे",
        "step3-title": "सरकारी योजना आणि दस्तऐवज",
        "scheme-label": "तुम्ही कोणत्याही सरकारी योजनेअंतर्गत अर्ज करत आहात का?",
        "scheme-yes": "होय",
        "scheme-no": "नाही",
        "scheme-details-label": "योजनेचे नाव स्पष्ट करा",
        "documents-label": "आवश्यक दस्तऐवज (स्पष्ट स्कॅन/फोटो अपलोड करा)",
        "aadhaar-doc": "आधार कार्ड (प्रत)",
        "property-doc": "मालमत्ता दस्तऐवज (७/१२ उतारा, विक्रीदस्तऐवज)",
        "residence-doc": "निवास पुरावा (मतदार ओळखपत्र/वीज बिल)",
        "income-doc": "उत्पन्न दाखला (असल्यास)",
        "court-doc": "कोणताही न्यायालयीन नोटीस/मागील कायदेशीर तक्रार",
        "upload-label": "दस्तऐवज अपलोड करा (PDF/JPEG/PNG)",
        "prev3-btn": "मागे",
        "next3-btn": "अर्जाची समीक्षा करा",
        "review-title": "तुमचा अर्ज पुनरावलोकन करा",
        "personal-review-title": "वैयक्तिक तपशील",
        "issue-review-title": "समस्येचे तपशील",
        "scheme-review-title": "योजना आणि दस्तऐवज",
        "uploaded-files-title": "अपलोड केलेले दस्तऐवज",
        "declaration-text": "मी घोषित करतो/करते की दिलेली सर्व माहिती माझ्या ज्ञानाप्रमाणे खरी आहे. मी जनसहायताला माझे दस्तऐवज सत्यापित करण्यास आणि माझ्या वतीने कायदेशीर सहाय्य मिळविण्यास अधिकृत करतो/करते.",
        "prev4-btn": "मागे",
        "submit-btn": "अर्ज सबमिट करा",
        "success-title": "अर्ज यशस्वीरित्या सबमिट केला!",
        "success-text": "जनसहायतामध्ये अर्ज करण्याबद्दल धन्यवाद. तुमचा अर्ज आयडी आहे",
        "new-application-btn": "नवीन अर्ज सुरू करा",
        "footer-text": "© २०२५ जनसहायता कम्युनिटी कायदेशीर सल्ला. सर्व हक्क राखीव.",
        "contact-text": "हेल्पलाइन: XXXX-XXXXXX | ईमेल: help@jansahayata.org"
    },
    hi: {
        "hero-title": "मुफ्त कानूनी सलाह और संपत्ति अधिकार सहायता",
        "hero-text": "जनसहायता महाराष्ट्र भर में संपत्ति विवाद, विरासत दावों और किरायेदार अधिकारों के लिए मुफ्त कानूनी सहायता प्रदान करता है।",
        "apply-now-btn": "अभी आवेदन करें",
        "about-title": "जनसहायता के बारे में",
        "about-text-1": "जनसहायता एक समुदाय-संचालित पहल है जो संपत्ति अधिकारों, भूमि विवादों, विरासत कानूनों, किरायेदारी मुद्दों और अन्य नागरिक कानूनी मामलों पर मुफ्त कानूनी सलाह और सहायता प्रदान करती है।",
        "about-text-2": "हमारा कार्यक्रम लाभार्थियों को कानूनी विशेषज्ञों, पैरालीगल्स और सरकारी योजनाओं से जोड़ता है ताकि संपत्ति से संबंधित विवादों का न्यायसंगत समाधान सुनिश्चित किया जा सके।",
        "schemes-title": "महाराष्ट्र सरकार की योजनाएं (2025)",
        "scheme1-title": "एमएसएलएसए मुफ्त कानूनी सहायता",
        "scheme1-desc": "महाराष्ट्र राज्य विधिक सेवा प्राधिकरण द्वारा वंचित समूहों के लिए मुफ्त कानूनी सहायता।",
        "scheme1-link": "वेबसाइट देखें",
        "scheme2-title": "ई-दाखिल पोर्टल",
        "scheme2-desc": "सभी नागरिकों के लिए ऑनलाइन संपत्ति विवाद दाखिल करने की प्रणाली।",
        "scheme2-link": "वेबसाइट देखें",
        "scheme3-title": "महा भूलेख",
        "scheme3-desc": "भूमि मालिकों के लिए डिजिटल भूमि रिकॉर्ड (7/12 एक्सट्रैक्ट)।",
        "scheme3-link": "वेबसाइट देखें",
        "form-title": "आवेदन फॉर्म",
        "step1-title": "व्यक्तिगत विवरण",
        "name-label": "पूरा नाम",
        "gender-label": "लिंग",
        "male-option": "पुरुष",
        "female-option": "महिला",
        "other-option": "अन्य",
        "age-label": "आयु",
        "contact-label": "संपर्क नंबर",
        "email-label": "ईमेल (वैकल्पिक)",
        "address-label": "निवास पता",
        "aadhaar-label": "आधार नंबर",
        "income-label": "वार्षिक आय (₹)",
        "next1-btn": "आगे",
        "step2-title": "कानूनी समस्या विवरण",
        "issue-label": "कानूनी समस्या का प्रकार",
        "land-option": "भूमि विवाद",
        "inheritance-option": "विरासत दावा",
        "tenant-option": "किरायेदार अधिकार",
        "fraud-option": "संपत्ति धोखाधड़ी",
        "acquisition-option": "भूमि अधिग्रहण",
        "eviction-option": "अवैध निष्कासन",
        "issue-desc-label": "समस्या का संक्षिप्त विवरण",
        "approached-label": "क्या आपने पहले किसी अधिकारी से संपर्क किया है?",
        "yes-option": "हाँ",
        "no-option": "नहीं",
        "authority-label": "संपर्क किए गए अधिकारी का विवरण",
        "prev2-btn": "पिछला",
        "next2-btn": "आगे",
        "step3-title": "सरकारी योजनाएं और दस्तावेज",
        "scheme-label": "क्या आप किसी सरकारी योजना के तहत आवेदन कर रहे हैं?",
        "scheme-yes": "हाँ",
        "scheme-no": "नहीं",
        "scheme-details-label": "योजना का नाम निर्दिष्ट करें",
        "documents-label": "आवश्यक दस्तावेज (स्पष्ट स्कैन/फोटो अपलोड करें)",
        "aadhaar-doc": "आधार कार्ड (प्रति)",
        "property-doc": "संपत्ति दस्तावेज (7/12 एक्सट्रैक्ट, बिक्री दस्तावेज)",
        "residence-doc": "निवास प्रमाण (मतदाता आईडी/बिजली बिल)",
        "income-doc": "आय प्रमाणपत्र (यदि लागू हो)",
        "court-doc": "कोई न्यायालय नोटिस/पिछली कानूनी शिकायत",
        "upload-label": "दस्तावेज अपलोड करें (PDF/JPEG/PNG)",
        "prev3-btn": "पिछला",
        "next3-btn": "आवेदन समीक्षा करें",
        "review-title": "अपना आवेदन समीक्षा करें",
        "personal-review-title": "व्यक्तिगत विवरण",
        "issue-review-title": "समस्या विवरण",
        "scheme-review-title": "योजना और दस्तावेज",
        "uploaded-files-title": "अपलोड किए गए दस्तावेज",
        "declaration-text": "मैं घोषणा करता/करती हूं कि प्रदान की गई सभी जानकारी मेरी जानकारी के अनुसार सही है। मैं जनसहायता को अपने दस्तावेजों को सत्यापित करने और मेरी ओर से कानूनी सहायता प्राप्त करने के लिए अधिकृत करता/करती हूं।",
        "prev4-btn": "पिछला",
        "submit-btn": "आवेदन जमा करें",
        "success-title": "आवेदन सफलतापूर्वक जमा हो गया!",
        "success-text": "जनसहायता में आवेदन करने के लिए धन्यवाद। आपका आवेदन आईडी है",
        "new-application-btn": "नया आवेदन शुरू करें",
        "footer-text": "© 2025 जनसहायता कम्युनिटी लीगल एडवाइस। सर्वाधिकार सुरक्षित।",
        "contact-text": "हेल्पलाइन: XXXX-XXXXXX | ईमेल: help@jansahayata.org"
    },
    kn: {
        "hero-title": "ಉಚಿತ ಕಾನೂನು ಸಲಹೆ ಮತ್ತು ಆಸ್ತಿ ಹಕ್ಕುಗಳ ಸಹಾಯ",
        "hero-text": "ಜನಸಹಾಯತಾ ಮಹಾರಾಷ್ಟ್ರದಾದ್ಯಂತ ಆಸ್ತಿ ವಿವಾದಗಳು, ಆನುವಂಶಿಕ ಹಕ್ಕುಗಳು ಮತ್ತು ಬಾಡಿಗೆದಾರರ ಹಕ್ಕುಗಳಿಗೆ ಉಚಿತ ಕಾನೂನು ಸಹಾಯವನ್ನು ಒದಗಿಸುತ್ತದೆ.",
        "apply-now-btn": "ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        "about-title": "ಜನಸಹಾಯತಾ ಬಗ್ಗೆ",
        "about-text-1": "ಜನಸಹಾಯತಾ ಎಂಬುದು ಸಮುದಾಯ-ಚಾಲಿತ ಉಪಕ್ರಮವಾಗಿದ್ದು, ಆಸ್ತಿ ಹಕ್ಕುಗಳು, ಭೂ ವಿವಾದಗಳು, ಆನುವಂಶಿಕ ಕಾನೂನುಗಳು, ಬಾಡಿಗೆದಾರರ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಇತರ ನಾಗರಿಕ ಕಾನೂನು ವಿಷಯಗಳಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ ಉಚಿತ ಕಾನೂನು ಸಲಹೆ ಮತ್ತು ಸಹಾಯವನ್ನು ಒದಗಿಸುತ್ತದೆ.",
        "about-text-2": "ನಮ್ಮ ಕಾರ್ಯಕ್ರಮವು ಆಸ್ತಿ ಸಂಬಂಧಿತ ವಿವಾದಗಳ ನ್ಯಾಯೋಚಿತ ಪರಿಹಾರವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಲಾಭಾರ್ಥಿಗಳನ್ನು ಕಾನೂನು ತಜ್ಞರು, ಪ್ಯಾರಲೀಗಲ್ಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
        "schemes-title": "ಮಹಾರಾಷ್ಟ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು (2025)",
        "scheme1-title": "ಎಂಎಸ್ಎಲ್ಎಸ್ಎ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ",
        "scheme1-desc": "ಮಹಾರಾಷ್ಟ್ರ ರಾಜ್ಯ ಕಾನೂನು ಸೇವಾ ಪ್ರಾಧಿಕಾರದ ಮೂಲಕ ಹಿಂದುಳಿದ ವರ್ಗಗಳಿಗೆ ಉಚಿತ ಕಾನೂನು ಸಹಾಯ.",
        "scheme1-link": "ವೆಬ್ಸೈಟ್ ಭೇಟಿ ಮಾಡಿ",
        "scheme2-title": "ಇ-ದಾಖಿಲೆ ಪೋರ್ಟಲ್",
        "scheme2-desc": "ಎಲ್ಲಾ ನಾಗರಿಕರಿಗೆ ಆನ್ಲೈನ್ ಆಸ್ತಿ ವಿವಾದ ದಾಖಲಿಸುವ ವ್ಯವಸ್ಥೆ.",
        "scheme2-link": "ವೆಬ್ಸೈಟ್ ಭೇಟಿ ಮಾಡಿ",
        "scheme3-title": "ಮಹಾ ಭೂಲೇಖ್",
        "scheme3-desc": "ಭೂಮಿ ಮಾಲೀಕರಿಗೆ ಡಿಜಿಟಲ್ ಭೂ ದಾಖಲೆಗಳು (7/12 ಎಕ್ಸ್ಟ್ರಾಕ್ಟ್).",
        "scheme3-link": "ವೆಬ್ಸೈಟ್ ಭೇಟಿ ಮಾಡಿ",
        "form-title": "ಅರ್ಜಿ ಫಾರ್ಮ್",
        "step1-title": "ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
        "name-label": "ಪೂರ್ಣ ಹೆಸರು",
        "gender-label": "ಲಿಂಗ",
        "male-option": "ಪುರುಷ",
        "female-option": "ಸ್ತ್ರೀ",
        "other-option": "ಇತರೆ",
        "age-label": "ವಯಸ್ಸು",
        "contact-label": "ಸಂಪರ್ಕ ಸಂಖ್ಯೆ",
        "email-label": "ಇಮೇಲ್ (ಐಚ್ಛಿಕ)",
        "address-label": "ನಿವಾಸದ ವಿಳಾಸ",
        "aadhaar-label": "ಆಧಾರ್ ಸಂಖ್ಯೆ",
        "income-label": "ವಾರ್ಷಿಕ ಆದಾಯ (₹)",
        "next1-btn": "ಮುಂದೆ",
        "step2-title": "ಕಾನೂನು ಸಮಸ್ಯೆಯ ವಿವರಗಳು",
        "issue-label": "ಕಾನೂನು ಸಮಸ್ಯೆಯ ಪ್ರಕಾರ",
        "land-option": "ಭೂ ವಿವಾದ",
        "inheritance-option": "ಆನುವಂಶಿಕ ಹಕ್ಕು",
        "tenant-option": "ಬಾಡಿಗೆದಾರರ ಹಕ್ಕುಗಳು",
        "fraud-option": "ಆಸ್ತಿ ವಂಚನೆ",
        "acquisition-option": "ಭೂಮಿ ಸ್ವಾಧೀನ",
        "eviction-option": "ಅಕ್ರಮ ಹೊರಹಾಕುವಿಕೆ",
        "issue-desc-label": "ಸಮಸ್ಯೆಯ ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ",
        "approached-label": "ನೀವು ಮೊದಲು ಯಾವುದೇ ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದೀರಾ?",
        "yes-option": "ಹೌದು",
        "no-option": "ಇಲ್ಲ",
        "authority-label": "ಸಂಪರ್ಕಿಸಿದ ಅಧಿಕಾರಿಗಳ ವಿವರಗಳು",
        "prev2-btn": "ಹಿಂದೆ",
        "next2-btn": "ಮುಂದೆ",
        "step3-title": "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ದಾಖಲೆಗಳು",
        "scheme-label": "ನೀವು ಯಾವುದೇ ಸರ್ಕಾರಿ ಯೋಜನೆಯ ಅಡಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿದ್ದೀರಾ?",
        "scheme-yes": "ಹೌದು",
        "scheme-no": "ಇಲ್ಲ",
        "scheme-details-label": "ಯೋಜನೆಯ ಹೆಸರನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸಿ",
        "documents-label": "ಅಗತ್ಯ ದಾಖಲೆಗಳು (ಸ್ಪಷ್ಟ ಸ್ಕ್ಯಾನ್/ಫೋಟೋಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ)",
        "aadhaar-doc": "ಆಧಾರ್ ಕಾರ್ಡ್ (ನಕಲು)",
        "property-doc": "ಆಸ್ತಿ ದಾಖಲೆಗಳು (7/12 ಎಕ್ಸ್ಟ್ರಾಕ್ಟ್, ಮಾರಾಟದ ದಾಖಲೆ)",
        "residence-doc": "ನಿವಾಸದ ಪುರಾವೆ (ಮತದಾರ ಐಡಿ/ವಿದ್ಯುತ್ ಬಿಲ್)",
        "income-doc": "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (ಅಗತ್ಯವಿದ್ದರೆ)",
        "court-doc": "ಯಾವುದೇ ನ್ಯಾಯಾಲಯದ ನೋಟೀಸ್/ಹಿಂದಿನ ಕಾನೂನು ದೂರು",
        "upload-label": "ದಾಖಲೆಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ (PDF/JPEG/PNG)",
        "prev3-btn": "ಹಿಂದೆ",
        "next3-btn": "ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "review-title": "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "personal-review-title": "ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
        "issue-review-title": "ಸಮಸ್ಯೆಯ ವಿವರಗಳು",
        "scheme-review-title": "ಯೋಜನೆ ಮತ್ತು ದಾಖಲೆಗಳು",
        "uploaded-files-title": "ಅಪ್ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಗಳು",
        "declaration-text": "ನಾನು ಘೋಷಿಸುತ್ತೇನೆ/ಘೋಷಿಸುತ್ತೇವೆ, ನೀಡಿರುವ ಎಲ್ಲಾ ಮಾಹಿತಿಯು ನನ್ನ/ನಮ್ಮ ಜ್ಞಾನದಲ್ಲಿ ನಿಜವಾಗಿದೆ. ನನ್ನ/ನಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ನನ್ನ/ನಮ್ಮ ಪರವಾಗಿ ಕಾನೂನು ಸಹಾಯವನ್ನು ಪಡೆಯಲು ನಾನು/ನಾವು ಜನಸಹಾಯತಾವನ್ನು ಅಧಿಕೃತಗೊಳಿಸುತ್ತೇನೆ/ಅಧಿಕೃತಗೊಳಿಸುತ್ತೇವೆ.",
        "prev4-btn": "ಹಿಂದೆ",
        "submit-btn": "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        "success-title": "ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
        "success-text": "ಜನಸಹಾಯತಾಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಅರ್ಜಿ ಐಡಿ",
        "new-application-btn": "ಹೊಸ ಅರ್ಜಿ ಪ್ರಾರಂಭಿಸಿ",
        "footer-text": "© 2025 ಜನಸಹಾಯತಾ ಸಮುದಾಯ ಕಾನೂನು ಸಲಹೆ. ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
        "contact-text": "ಹೆಲ್ಪ್ಲೈನ್: XXXX-XXXXXX | ಇಮೇಲ್: help@jansahayata.org"
    }
};

function changeLanguage(language) {
    const elements = document.querySelectorAll('[id]');
    elements.forEach(element => {
        const key = element.id;
        if (translations[language] && translations[language][key]) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translations[language][key];
            } else if (element.tagName === 'INPUT' && element.type === 'button') {
                element.value = translations[language][key];
            } else if (element.tagName === 'BUTTON') {
                element.textContent = translations[language][key];
            } else if (element.tagName === 'OPTION') {
                // Skip options as they are handled by the select element itself
            } else {
                element.textContent = translations[language][key];
            }
        }
    });
    
    // Update placeholders
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="tel"], input[type="email"], textarea');
    inputs.forEach(input => {
        const key = input.id + '-placeholder';
        if (translations[language] && translations[language][key]) {
            input.placeholder = translations[language][key];
        }
    });
}