document.addEventListener('DOMContentLoaded', function() {
    // Language selection functionality
    const languageSelect = document.getElementById('language-select');
    languageSelect.addEventListener('change', function() {
        const selectedLanguage = this.value;
        updateLanguage(selectedLanguage);
    });

    // Form review functionality
    const reviewBtn = document.getElementById('review-btn');
    const reviewModal = document.getElementById('review-modal');
    const closeModal = document.querySelector('.close');
    const editBtn = document.getElementById('edit-btn');
    const submitBtn = document.getElementById('submit-btn');
    const confirmationModal = document.getElementById('confirmation-modal');
    const closeConfirmation = document.getElementById('close-confirmation');

    reviewBtn.addEventListener('click', showReview);
    closeModal.addEventListener('click', () => reviewModal.style.display = 'none');
    editBtn.addEventListener('click', () => reviewModal.style.display = 'none');
    submitBtn.addEventListener('click', submitForm);
    closeConfirmation.addEventListener('click', () => {
        confirmationModal.style.display = 'none';
        document.getElementById('application-form').reset();
    });

    // Other purpose radio button functionality
    const otherPurposeRadio = document.getElementById('other-purpose');
    const otherPurposeText = document.getElementById('other-purpose-text');
    
    otherPurposeRadio.addEventListener('change', function() {
        otherPurposeText.disabled = !this.checked;
        if (this.checked) otherPurposeText.focus();
    });

    // Show/hide fields based on applicant type
    const applicantTypeRadios = document.querySelectorAll('input[name="applicant-type"]');
    const orgNameGroup = document.getElementById('org-name-group');
    const ngoCertificateItem = document.getElementById('ngo-certificate-item');
    
    applicantTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            orgNameGroup.style.display = this.value === 'individual' ? 'none' : 'block';
            ngoCertificateItem.style.display = this.value === 'ngo' ? 'block' : 'none';
        });
    });

    // Show/hide police verification based on purpose
    const purposeRadios = document.querySelectorAll('input[name="purpose"]');
    const policeVerificationItem = document.getElementById('police-verification-item');
    
    purposeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            policeVerificationItem.style.display = this.value === 'volunteer' ? 'block' : 'none';
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === reviewModal) {
            reviewModal.style.display = 'none';
        }
        if (event.target === confirmationModal) {
            confirmationModal.style.display = 'none';
            document.getElementById('application-form').reset();
        }
    });

    // Initialize form fields visibility
    document.querySelector('input[name="applicant-type"][value="individual"]').checked = true;
    orgNameGroup.style.display = 'none';
    ngoCertificateItem.style.display = 'none';
    policeVerificationItem.style.display = 'none';
});

function showReview() {
    const form = document.getElementById('application-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const reviewContent = document.getElementById('review-content');
    reviewContent.innerHTML = '';

    // Personal Details
    const personalSection = document.createElement('div');
    personalSection.className = 'review-section';
    personalSection.innerHTML = '<h3>Personal Details</h3>';
    
    addReviewItem(personalSection, 'Full Name', document.getElementById('full-name').value);
    
    const gender = document.querySelector('input[name="gender"]:checked');
    addReviewItem(personalSection, 'Gender', gender ? gender.nextElementSibling.textContent : '');
    
    addReviewItem(personalSection, 'Date of Birth', document.getElementById('dob').value);
    addReviewItem(personalSection, 'Contact No.', document.getElementById('contact').value);
    addReviewItem(personalSection, 'Email ID', document.getElementById('email').value);
    addReviewItem(personalSection, 'Address', document.getElementById('address').value);
    addReviewItem(personalSection, 'City', document.getElementById('city').value);
    addReviewItem(personalSection, 'District', document.getElementById('district').value);
    addReviewItem(personalSection, 'Pincode', document.getElementById('pincode').value);
    
    reviewContent.appendChild(personalSection);

    // Organization Details
    const orgSection = document.createElement('div');
    orgSection.className = 'review-section';
    orgSection.innerHTML = '<h3>Organization/Individual Details</h3>';
    
    const applicantType = document.querySelector('input[name="applicant-type"]:checked');
    addReviewItem(orgSection, 'Applying as', applicantType ? applicantType.nextElementSibling.textContent : '');
    
    if (applicantType && applicantType.value !== 'individual') {
        addReviewItem(orgSection, 'Organization Name', document.getElementById('org-name').value);
    }
    
    addReviewItem(orgSection, 'Profession', document.getElementById('profession').value);
    
    reviewContent.appendChild(orgSection);

    // Purpose
    const purposeSection = document.createElement('div');
    purposeSection.className = 'review-section';
    purposeSection.innerHTML = '<h3>Purpose of Joining</h3>';
    
    const purpose = document.querySelector('input[name="purpose"]:checked');
    let purposeText = purpose ? purpose.nextElementSibling.textContent : '';
    if (purpose && purpose.value === 'other') {
        purposeText += `: ${document.getElementById('other-purpose-text').value}`;
    }
    addReviewItem(purposeSection, 'Purpose', purposeText);
    
    reviewContent.appendChild(purposeSection);

    // Documents
    const docsSection = document.createElement('div');
    docsSection.className = 'review-section';
    docsSection.innerHTML = '<h3>Uploaded Documents</h3>';
    
    addReviewItem(docsSection, 'Identity Proof', document.getElementById('id-proof').files[0]?.name || 'Not uploaded');
    addReviewItem(docsSection, 'Address Proof', document.getElementById('address-proof').files[0]?.name || 'Not uploaded');
    addReviewItem(docsSection, 'Photograph', document.getElementById('photo').files[0]?.name || 'Not uploaded');
    
    if (purpose && purpose.value === 'volunteer') {
        addReviewItem(docsSection, 'Police Verification', document.getElementById('police-verification').files[0]?.name || 'Not uploaded');
    }
    
    if (applicantType && applicantType.value === 'ngo') {
        addReviewItem(docsSection, 'NGO Certificate', document.getElementById('ngo-certificate').files[0]?.name || 'Not uploaded');
    }
    
    const recommendationFile = document.getElementById('recommendation-letter').files[0];
    if (recommendationFile) {
        addReviewItem(docsSection, 'Recommendation Letter', recommendationFile.name);
    }
    
    reviewContent.appendChild(docsSection);

    // Show the modal
    document.getElementById('review-modal').style.display = 'block';
}

function addReviewItem(section, label, value) {
    const item = document.createElement('div');
    item.className = 'review-item';
    item.innerHTML = `<strong>${label}:</strong> ${value || 'Not provided'}`;
    section.appendChild(item);
}

function submitForm() {
    // In a real application, you would send the form data to a server here
    // For this demo, we'll just show a confirmation message
    
    document.getElementById('review-modal').style.display = 'none';
    document.getElementById('confirmation-modal').style.display = 'block';
}

// Language translation functionality
const translations = {
    en: {
        "main-title": "JanSahayata Safety & Crime Prevention Network",
        "nav-about": "About",
        "nav-schemes": "Schemes",
        "nav-apply": "Apply",
        "nav-contact": "Contact",
        "about-title": "About JanSahayata",
        "about-text1": "JanSahayata Safety & Crime Prevention Network is a Maharashtra Government-supported initiative aimed at enhancing public safety, reducing crime, and fostering cooperation between citizens and law enforcement agencies.",
        "about-text2": "The network focuses on crime prevention through awareness programs, community policing to strengthen neighborhood security, emergency assistance for victims of crime, collaboration with government agencies to implement safety measures, and training programs on self-defense, cyber safety, and legal rights.",
        "schemes-title": "Maharashtra Government's JanSahayata Schemes (2025)",
        "scheme1-title": "Suraksha Mitra Yojana",
        "scheme1-desc": "Encourage citizen volunteers to assist police in crime prevention. Benefits include training, ID cards, and recognition for active volunteers.",
        "scheme2-title": "Cyber Suraksha Abhiyan",
        "scheme2-desc": "Combat cybercrime through awareness and rapid response. Features include free workshops, helpline (1930), and cyber safety toolkits.",
        "scheme3-title": "Mahila Suraksha Pathak",
        "scheme3-desc": "Ensure women's safety through dedicated patrols and emergency response. Features include \"Pink Patrol\" vans, women's helpline (1091), and self-defense training.",
        "scheme4-title": "Yuva Rakshak Scheme",
        "scheme4-desc": "Engage youth in community policing and anti-drug campaigns. Benefits include certificates, stipends for active participants, and skill development.",
        "scheme5-title": "Gramin Suraksha Kavach",
        "scheme5-desc": "Strengthen rural safety with village-level safety committees. Features include emergency alert systems, community watch groups.",
        "scheme6-title": "Aaple Police – JanSahayata App",
        "scheme6-desc": "Real-time crime reporting and emergency assistance. Features include GPS-based alerts, SOS button, and direct police contact.",
        "apply-title": "Application Form",
        "personal-title": "Personal Details",
        "name-label": "Full Name:",
        "gender-label": "Gender:",
        "male-label": "Male",
        "female-label": "Female",
        "other-label": "Other",
        "dob-label": "Date of Birth:",
        "contact-label": "Contact No.:",
        "email-label": "Email ID:",
        "address-label": "Address:",
        "city-label": "City:",
        "district-label": "District:",
        "pincode-label": "Pincode:",
        "org-title": "Organization/Individual Details",
        "applicant-type-label": "Are you applying as an:",
        "individual-label": "Individual",
        "ngo-label": "NGO",
        "business-label": "Business",
        "govt-label": "Government Employee",
        "org-name-label": "Organization Name (if applicable):",
        "profession-label": "Profession:",
        "purpose-title": "Purpose of Joining",
        "purpose-label": "Why do you want to join JanSahayata Safety & Crime Prevention Network?",
        "volunteer-label": "Volunteer",
        "assistance-label": "Seek Assistance",
        "partner-label": "Partner in Safety Programs",
        "other-purpose-label": "Other (Specify)",
        "docs-title": "Required Documents",
        "id-proof-label": "Identity Proof (Aadhaar Card / PAN Card / Voter ID / Passport):",
        "address-proof-label": "Address Proof (Electricity Bill / Ration Card / Driving License):",
        "photo-label": "Passport-sized Photograph (2 copies):",
        "police-label": "Police Verification Certificate (for volunteers):",
        "ngo-cert-label": "NGO Registration Certificate (if applicable):",
        "recommendation-label": "Letter of Recommendation (if any):",
        "review-btn": "Review Application",
        "reset-btn": "Reset Form",
        "review-title": "Review Your Application",
        "edit-btn": "Edit Application",
        "submit-btn": "Submit Application",
        "confirmation-title": "Application Submitted Successfully!",
        "confirmation-text": "Thank you for applying to the JanSahayata Safety & Crime Prevention Network. Your application has been received and will be processed shortly.",
        "close-confirmation": "Close",
        "contact-title": "Contact Us",
        "helpline-label": "Helpline:",
        "helpline-numbers": "100 (Police) | 1091 (Women's Helpline) | 1930 (Cyber Crime)",
        "email-contact-label": "Email:",
        "website-label": "Website:",
        "footer-text": "© 2025 JanSahayata Safety & Crime Prevention Network.",
        "rights-text": "All rights reserved."
    },
    mr: {
        "main-title": "जनसहायता सुरक्षा आणि गुन्हे प्रतिबंधक नेटवर्क",
        "nav-about": "माहिती",
        "nav-schemes": "योजना",
        "nav-apply": "अर्ज करा",
        "nav-contact": "संपर्क",
        "about-title": "जनसहायता बद्दल",
        "about-text1": "जनसहायता सुरक्षा आणि गुन्हे प्रतिबंधक नेटवर्क ही महाराष्ट्र शासनाची एक पहिल आहे ज्याचा उद्देश सार्वजनिक सुरक्षा वाढवणे, गुन्हे कमी करणे आणि नागरिक आणि कायदा राखणाऱ्या संस्थांमध्ये सहकार्य वाढवणे आहे.",
        "about-text2": "हे नेटवर्क जागरूकता कार्यक्रमांद्वारे गुन्हे प्रतिबंध, समुदाय पोलिसिंगद्वारे शेजारची सुरक्षा, गुन्ह्याच्या बळी ठरलेल्यांना आणीबाणी मदत, सुरक्षा उपाययोजना अंमलात आणण्यासाठी शासकीय संस्थांसोबत सहकार्य आणि स्वयंरक्षण, सायबर सुरक्षा आणि कायदेशीर हक्कांवरील प्रशिक्षण कार्यक्रमांवर लक्ष केंद्रित करते.",
        "schemes-title": "महाराष्ट्र शासनाच्या जनसहायता योजना (२०२५)",
        "scheme1-title": "सुरक्षा मित्र योजना",
        "scheme1-desc": "गुन्हे प्रतिबंधात पोलिसांना मदत करण्यासाठी नागरिक स्वयंसेवकांना प्रोत्साहन. सक्रिय स्वयंसेवकांना प्रशिक्षण, ओळखपत्र आणि मान्यता यांचा लाभ.",
        "scheme2-title": "सायबर सुरक्षा अभियान",
        "scheme2-desc": "जागरूकता आणि द्रुत प्रतिसादाद्वारे सायबर गुन्हे रोखणे. विनामूल्य कार्यशाळा, हेल्पलाइन (१९३०) आणि सायबर सुरक्षा साधने यांचा समावेश.",
        "scheme3-title": "महिला सुरक्षा पथक",
        "scheme3-desc": "समर्पित पेट्रोल आणि आणीबाणी प्रतिसादाद्वारे महिलांची सुरक्षा सुनिश्चित करणे. \"पिंक पेट्रोल\" व्हॅन, महिला हेल्पलाइन (१०९१) आणि स्वयंरक्षण प्रशिक्षण यांचा समावेश.",
        "scheme4-title": "युवा रक्षक योजना",
        "scheme4-desc": "युवकांना समुदाय पोलिसिंग आणि मादक द्रव्य विरोधी मोहिमांमध्ये सहभागी करणे. सक्रिय सहभागींना प्रमाणपत्रे, स्टायपेंड आणि कौशल्य विकास यांचा लाभ.",
        "scheme5-title": "ग्रामीण सुरक्षा कवच",
        "scheme5-desc": "गाव पातळीवरील सुरक्षा समित्यांद्वारे ग्रामीण सुरक्षा मजबूत करणे. आणीबाणी सतर्कता प्रणाली, समुदाय वॉच गट यांचा समावेश.",
        "scheme6-title": "आपले पोलीस – जनसहायता अॅप",
        "scheme6-desc": "रीअल-टाइम गुन्हा नोंदणी आणि आणीबाणी मदत. जीपीएस-आधारित सतर्कता, एसओएस बटण आणि थेट पोलीस संपर्क यांचा समावेश.",
        "apply-title": "अर्ज फॉर्म",
        "personal-title": "वैयक्तिक तपशील",
        "name-label": "पूर्ण नाव:",
        "gender-label": "लिंग:",
        "male-label": "पुरुष",
        "female-label": "स्त्री",
        "other-label": "इतर",
        "dob-label": "जन्मतारीख:",
        "contact-label": "संपर्क क्रमांक:",
        "email-label": "ईमेल आयडी:",
        "address-label": "पत्ता:",
        "city-label": "शहर:",
        "district-label": "जिल्हा:",
        "pincode-label": "पिनकोड:",
        "org-title": "संस्था/व्यक्तिगत तपशील",
        "applicant-type-label": "तुम्ही अर्जदार म्हणून अर्ज करीत आहात:",
        "individual-label": "व्यक्ती",
        "ngo-label": "एनजीओ",
        "business-label": "व्यवसाय",
        "govt-label": "शासकीय कर्मचारी",
        "org-name-label": "संस्थेचे नाव (असल्यास):",
        "profession-label": "व्यवसाय:",
        "purpose-title": "सहभागाचा उद्देश",
        "purpose-label": "तुम्ही जनसहायता सुरक्षा आणि गुन्हे प्रतिबंधक नेटवर्कमध्ये का सामील होऊ इच्छिता?",
        "volunteer-label": "स्वयंसेवक",
        "assistance-label": "मदत मागणे",
        "partner-label": "सुरक्षा कार्यक्रमांमध्ये भागीदार",
        "other-purpose-label": "इतर (स्पष्ट करा)",
        "docs-title": "आवश्यक कागदपत्रे",
        "id-proof-label": "ओळखपत्र (आधार कार्ड / पॅन कार्ड / मतदार ओळखपत्र / पासपोर्ट):",
        "address-proof-label": "पत्ता पुरावा (वीज बिल / रेशन कार्ड / ड्रायव्हिंग लायसन्स):",
        "photo-label": "पासपोर्ट आकाराचे फोटो (२ प्रती):",
        "police-label": "पोलीस पडताळणी प्रमाणपत्र (स्वयंसेवकांसाठी):",
        "ngo-cert-label": "एनजीओ नोंदणी प्रमाणपत्र (असल्यास):",
        "recommendation-label": "शिफारस पत्र (असल्यास):",
        "review-btn": "अर्ज पुनरावलोकन",
        "reset-btn": "फॉर्म रीसेट करा",
        "review-title": "तुमचा अर्ज पुनरावलोकन करा",
        "edit-btn": "अर्ज संपादित करा",
        "submit-btn": "अर्ज सबमिट करा",
        "confirmation-title": "अर्ज यशस्वीरित्या सबमिट केला!",
        "confirmation-text": "जनसहायता सुरक्षा आणि गुन्हे प्रतिबंधक नेटवर्कमध्ये अर्ज करण्याबद्दल धन्यवाद. तुमचा अर्ज प्राप्त झाला आहे आणि लवकरच प्रक्रिया केला जाईल.",
        "close-confirmation": "बंद करा",
        "contact-title": "आमच्याशी संपर्क साधा",
        "helpline-label": "हेल्पलाइन:",
        "helpline-numbers": "१०० (पोलीस) | १०९१ (महिला हेल्पलाइन) | १९३० (सायबर गुन्हा)",
        "email-contact-label": "ईमेल:",
        "website-label": "वेबसाइट:",
        "footer-text": "© २०२५ जनसहायता सुरक्षा आणि गुन्हे प्रतिबंधक नेटवर्क.",
        "rights-text": "सर्व हक्क राखीव."
    },
    hi: {
        "main-title": "जनसहायता सुरक्षा एवं अपराध निवारण नेटवर्क",
        "nav-about": "के बारे में",
        "nav-schemes": "योजनाएं",
        "nav-apply": "आवेदन करें",
        "nav-contact": "संपर्क करें",
        "about-title": "जनसहायता के बारे में",
        "about-text1": "जनसहायता सुरक्षा एवं अपराध निवारण नेटवर्क महाराष्ट्र सरकार द्वारा समर्थित एक पहल है जिसका उद्देश्य सार्वजनिक सुरक्षा बढ़ाना, अपराध कम करना और नागरिकों एवं कानून प्रवर्तन एजेंसियों के बीच सहयोग बढ़ाना है।",
        "about-text2": "यह नेटवर्क जागरूकता कार्यक्रमों के माध्यम से अपराध निवारण, पड़ोस सुरक्षा मजबूत करने के लिए सामुदायिक पुलिसिंग, अपराध पीड़ितों को आपातकालीन सहायता, सुरक्षा उपायों को लागू करने के लिए सरकारी एजेंसियों के साथ सहयोग और आत्मरक्षा, साइबर सुरक्षा और कानूनी अधिकारों पर प्रशिक्षण कार्यक्रमों पर केंद्रित है।",
        "schemes-title": "महाराष्ट्र सरकार की जनसहायता योजनाएं (2025)",
        "scheme1-title": "सुरक्षा मित्र योजना",
        "scheme1-desc": "अपराध निवारण में पुलिस की सहायता के लिए नागरिक स्वयंसेवकों को प्रोत्साहित करना। सक्रिय स्वयंसेवकों को प्रशिक्षण, आईडी कार्ड और मान्यता का लाभ।",
        "scheme2-title": "साइबर सुरक्षा अभियान",
        "scheme2-desc": "जागरूकता और त्वरित प्रतिक्रिया के माध्यम से साइबर अपराध से लड़ना। निःशुल्क कार्यशालाएं, हेल्पलाइन (1930) और साइबर सुरक्षा टूलकिट शामिल हैं।",
        "scheme3-title": "महिला सुरक्षा पथक",
        "scheme3-desc": "समर्पित पेट्रोल और आपातकालीन प्रतिक्रिया के माध्यम से महिलाओं की सुरक्षा सुनिश्चित करना। \"पिंक पेट्रोल\" वैन, महिला हेल्पलाइन (1091) और आत्मरक्षा प्रशिक्षण शामिल हैं।",
        "scheme4-title": "युवा रक्षक योजना",
        "scheme4-desc": "युवाओं को सामुदायिक पुलिसिंग और नशा विरोधी अभियानों में शामिल करना। सक्रिय प्रतिभागियों को प्रमाणपत्र, छात्रवृत्ति और कौशल विकास का लाभ।",
        "scheme5-title": "ग्रामीण सुरक्षा कवच",
        "scheme5-desc": "गांव स्तर की सुरक्षा समितियों के साथ ग्रामीण सुरक्षा मजबूत करना। आपातकालीन अलर्ट सिस्टम, सामुदायिक वॉच ग्रुप शामिल हैं।",
        "scheme6-title": "आपले पोलीस – जनसहायता ऐप",
        "scheme6-desc": "रीयल-टाइम अपराध रिपोर्टिंग और आपातकालीन सहायता। जीपीएस-आधारित अलर्ट, एसओएस बटन और सीधा पुलिस संपर्क शामिल हैं।",
        "apply-title": "आवेदन पत्र",
        "personal-title": "व्यक्तिगत विवरण",
        "name-label": "पूरा नाम:",
        "gender-label": "लिंग:",
        "male-label": "पुरुष",
        "female-label": "महिला",
        "other-label": "अन्य",
        "dob-label": "जन्म तिथि:",
        "contact-label": "संपर्क नंबर:",
        "email-label": "ईमेल आईडी:",
        "address-label": "पता:",
        "city-label": "शहर:",
        "district-label": "जिला:",
        "pincode-label": "पिन कोड:",
        "org-title": "संगठन/व्यक्तिगत विवरण",
        "applicant-type-label": "आप आवेदन कर रहे हैं एक:",
        "individual-label": "व्यक्ति",
        "ngo-label": "एनजीओ",
        "business-label": "व्यवसाय",
        "govt-label": "सरकारी कर्मचारी",
        "org-name-label": "संगठन का नाम (यदि लागू हो):",
        "profession-label": "पेशा:",
        "purpose-title": "शामिल होने का उद्देश्य",
        "purpose-label": "आप जनसहायता सुरक्षा एवं अपराध निवारण नेटवर्क में क्यों शामिल होना चाहते हैं?",
        "volunteer-label": "स्वयंसेवक",
        "assistance-label": "सहायता प्राप्त करना",
        "partner-label": "सुरक्षा कार्यक्रमों में भागीदार",
        "other-purpose-label": "अन्य (निर्दिष्ट करें)",
        "docs-title": "आवश्यक दस्तावेज",
        "id-proof-label": "पहचान प्रमाण (आधार कार्ड / पैन कार्ड / मतदाता आईडी / पासपोर्ट):",
        "address-proof-label": "पता प्रमाण (बिजली बिल / राशन कार्ड / ड्राइविंग लाइसेंस):",
        "photo-label": "पासपोर्ट आकार की तस्वीर (2 कॉपी):",
        "police-label": "पुलिस सत्यापन प्रमाणपत्र (स्वयंसेवकों के लिए):",
        "ngo-cert-label": "एनजीओ पंजीकरण प्रमाणपत्र (यदि लागू हो):",
        "recommendation-label": "सिफारिश पत्र (यदि कोई हो):",
        "review-btn": "आवेदन समीक्षा",
        "reset-btn": "फॉर्म रीसेट",
        "review-title": "अपना आवेदन समीक्षा करें",
        "edit-btn": "आवेदन संपादित करें",
        "submit-btn": "आवेदन जमा करें",
        "confirmation-title": "आवेदन सफलतापूर्वक जमा!",
        "confirmation-text": "जनसहायता सुरक्षा एवं अपराध निवारण नेटवर्क में आवेदन करने के लिए धन्यवाद। आपका आवेदन प्राप्त हो गया है और जल्द ही संसाधित किया जाएगा।",
        "close-confirmation": "बंद करें",
        "contact-title": "हमसे संपर्क करें",
        "helpline-label": "हेल्पलाइन:",
        "helpline-numbers": "100 (पुलिस) | 1091 (महिला हेल्पलाइन) | 1930 (साइबर अपराध)",
        "email-contact-label": "ईमेल:",
        "website-label": "वेबसाइट:",
        "footer-text": "© 2025 जनसहायता सुरक्षा एवं अपराध निवारण नेटवर्क।",
        "rights-text": "सर्वाधिकार सुरक्षित।"
    },
    kn: {
        "main-title": "ಜನಸಹಾಯ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಪರಾಧ ತಡೆಗಟ್ಟುವ ನೆಟ್ವರ್ಕ್",
        "nav-about": "ಬಗ್ಗೆ",
        "nav-schemes": "ಯೋಜನೆಗಳು",
        "nav-apply": "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        "nav-contact": "ಸಂಪರ್ಕ",
        "about-title": "ಜನಸಹಾಯ ಬಗ್ಗೆ",
        "about-text1": "ಜನಸಹಾಯ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಪರಾಧ ತಡೆಗಟ್ಟುವ ನೆಟ್ವರ್ಕ್ ಮಹಾರಾಷ್ಟ್ರ ಸರ್ಕಾರದಿಂದ ಬೆಂಬಲಿತ ಒಂದು ಉಪಕ್ರಮವಾಗಿದ್ದು, ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆಯನ್ನು ಹೆಚ್ಚಿಸುವುದು, ಅಪರಾಧವನ್ನು ಕಡಿಮೆ ಮಾಡುವುದು ಮತ್ತು ನಾಗರಿಕರು ಮತ್ತು ಕಾನೂನು ಜಾರಿ ಸಂಸ್ಥೆಗಳ ನಡುವೆ ಸಹಕಾರವನ್ನು ಹೆಚ್ಚಿಸುವುದು ಇದರ ಉದ್ದೇಶವಾಗಿದೆ.",
        "about-text2": "ಈ ನೆಟ್ವರ್ಕ್ ಅಪರಾಧ ತಡೆಗಟ್ಟುವಿಕೆ, ನೆರೆಹೊರೆಯ ಸುರಕ್ಷತೆಯನ್ನು ಬಲಪಡಿಸಲು ಸಮುದಾಯ ಪೊಲೀಸಿಂಗ್, ಅಪರಾಧ ಬಲಿಪಶುಗಳಿಗೆ ತುರ್ತು ಸಹಾಯ, ಸುರಕ್ಷತೆ ಕ್ರಮಗಳನ್ನು ಜಾರಿಗೊಳಿಸಲು ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಗಳೊಂದಿಗೆ ಸಹಕಾರ ಮತ್ತು ಸ್ವ-ರಕ್ಷಣೆ, ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಕಾನೂನು ಹಕ್ಕುಗಳ ಬಗ್ಗೆ ತರಬೇತಿ ಕಾರ್ಯಕ್ರಮಗಳ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸಿದೆ.",
        "schemes-title": "ಮಹಾರಾಷ್ಟ್ರ ಸರ್ಕಾರದ ಜನಸಹಾಯ ಯೋಜನೆಗಳು (2025)",
        "scheme1-title": "ಸುರಕ್ಷಾ ಮಿತ್ರ ಯೋಜನೆ",
        "scheme1-desc": "ಪೊಲೀಸರಿಗೆ ಅಪರಾಧ ತಡೆಗಟ್ಟುವಿಕೆಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು ನಾಗರಿಕ ಸ್ವಯಂಸೇವಕರನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವುದು. ಸಕ್ರಿಯ ಸ್ವಯಂಸೇವಕರಿಗೆ ತರಬೇತಿ, ಐಡಿ ಕಾರ್ಡ್ಗಳು ಮತ್ತು ಮಾನ್ಯತೆಯ ಪ್ರಯೋಜನಗಳು.",
        "scheme2-title": "ಸೈಬರ್ ಸುರಕ್ಷಾ ಅಭಿಯಾನ",
        "scheme2-desc": "ಜಾಗೃತಿ ಮತ್ತು ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆಯ ಮೂಲಕ ಸೈಬರ್ ಅಪರಾಧವನ್ನು ಹೋರಾಡುವುದು. ಉಚಿತ ಕಾರ್ಯಾಗಾರಗಳು, ಹೆಲ್ಪ್ಲೈನ್ (1930) ಮತ್ತು ಸೈಬರ್ ಸುರಕ್ಷತೆ ಟೂಲ್ಕಿಟ್ಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.",
        "scheme3-title": "ಮಹಿಳಾ ಸುರಕ್ಷಾ ಪಥಕ",
        "scheme3-desc": "ಸಮರ್ಪಿತ ಪೆಟ್ರೋಲ್ ಮತ್ತು ತುರ್ತು ಪ್ರತಿಕ್ರಿಯೆಯ ಮೂಲಕ ಮಹಿಳೆಯರ ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸುವುದು. \"ಪಿಂಕ್ ಪೆಟ್ರೋಲ್\" ವ್ಯಾನ್ಗಳು, ಮಹಿಳಾ ಹೆಲ್ಪ್ಲೈನ್ (1091) ಮತ್ತು ಸ್ವ-ರಕ್ಷಣೆ ತರಬೇತಿಯನ್ನು ಒಳಗೊಂಡಿದೆ.",
        "scheme4-title": "ಯುವ ರಕ್ಷಕ ಯೋಜನೆ",
        "scheme4-desc": "ಯುವಕರನ್ನು ಸಮುದಾಯ ಪೊಲೀಸಿಂಗ್ ಮತ್ತು ಮಾದಕ ವಿರೋಧಿ ಅಭಿಯಾನಗಳಲ್ಲಿ ತೊಡಗಿಸಿಕೊಳ್ಳುವುದು. ಸಕ್ರಿಯ ಭಾಗವಹಿಸುವವರಿಗೆ ಪ್ರಮಾಣಪತ್ರಗಳು, ಸ್ಟೈಪೆಂಡ್ಗಳು ಮತ್ತು ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿಯ ಪ್ರಯೋಜನಗಳು.",
        "scheme5-title": "ಗ್ರಾಮೀಣ ಸುರಕ್ಷಾ ಕವಚ",
        "scheme5-desc": "ಗ್ರಾಮ ಮಟ್ಟದ ಸುರಕ್ಷಾ ಸಮಿತಿಗಳೊಂದಿಗೆ ಗ್ರಾಮೀಣ ಸುರಕ್ಷತೆಯನ್ನು ಬಲಪಡಿಸುವುದು. ತುರ್ತು ಎಚ್ಚರಿಕೆ ವ್ಯವಸ್ಥೆಗಳು, ಸಮುದಾಯ ವಾಚ್ ಗುಂಪುಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.",
        "scheme6-title": "ಆಪಲೆ ಪೊಲೀಸ್ – ಜನಸಹಾಯ ಅಪ್ಲಿಕೇಶನ್",
        "scheme6-desc": "ರಿಯಲ್-ಟೈಮ್ ಅಪರಾಧ ವರದಿ ಮಾಡುವಿಕೆ ಮತ್ತು ತುರ್ತು ಸಹಾಯ. ಜಿಪಿಎಸ್-ಆಧಾರಿತ ಎಚ್ಚರಿಕೆಗಳು, ಎಸ್ಒಎಸ್ ಬಟನ್ ಮತ್ತು ನೇರ ಪೊಲೀಸ್ ಸಂಪರ್ಕವನ್ನು ಒಳಗೊಂಡಿದೆ.",
        "apply-title": "ಅರ್ಜಿ ಫಾರ್ಮ್",
        "personal-title": "ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
        "name-label": "ಪೂರ್ಣ ಹೆಸರು:",
        "gender-label": "ಲಿಂಗ:",
        "male-label": "ಪುರುಷ",
        "female-label": "ಸ್ತ್ರೀ",
        "other-label": "ಇತರೆ",
        "dob-label": "ಜನ್ಮ ದಿನಾಂಕ:",
        "contact-label": "ಸಂಪರ್ಕ ಸಂಖ್ಯೆ:",
        "email-label": "ಇಮೇಲ್ ಐಡಿ:",
        "address-label": "ವಿಳಾಸ:",
        "city-label": "ನಗರ:",
        "district-label": "ಜಿಲ್ಲೆ:",
        "pincode-label": "ಪಿನ್ ಕೋಡ್:",
        "org-title": "ಸಂಸ್ಥೆ/ವೈಯಕ್ತಿಕ ವಿವರಗಳು",
        "applicant-type-label": "ನೀವು ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿರುವುದು ಒಂದು:",
        "individual-label": "ವ್ಯಕ್ತಿ",
        "ngo-label": "ಎನ್ಜಿಒ",
        "business-label": "ವ್ಯವಹಾರ",
        "govt-label": "ಸರ್ಕಾರಿ ಉದ್ಯೋಗಿ",
        "org-name-label": "ಸಂಸ್ಥೆಯ ಹೆಸರು (ಅನ್ವಯಿಸಿದರೆ):",
        "profession-label": "ವೃತ್ತಿ:",
        "purpose-title": "ಸೇರಲು ಉದ್ದೇಶ",
        "purpose-label": "ನೀವು ಜನಸಹಾಯ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಪರಾಧ ತಡೆಗಟ್ಟುವ ನೆಟ್ವರ್ಕ್ಗೆ ಏಕೆ ಸೇರಲು ಬಯಸುತ್ತೀರಿ?",
        "volunteer-label": "ಸ್ವಯಂಸೇವಕ",
        "assistance-label": "ಸಹಾಯ ಪಡೆಯಿರಿ",
        "partner-label": "ಸುರಕ್ಷತೆ ಕಾರ್ಯಕ್ರಮಗಳಲ್ಲಿ ಪಾಲುದಾರ",
        "other-purpose-label": "ಇತರೆ (ಸ್ಪಷ್ಟಪಡಿಸಿ)",
        "docs-title": "ಅಗತ್ಯ ದಾಖಲೆಗಳು",
        "id-proof-label": "ಗುರುತಿನ ಪುರಾವೆ (ಆಧಾರ್ ಕಾರ್ಡ್ / ಪ್ಯಾನ್ ಕಾರ್ಡ್ / ಮತದಾರ ಐಡಿ / ಪಾಸ್ಪೋರ್ಟ್):",
        "address-proof-label": "ವಿಳಾಸ ಪುರಾವೆ (ವಿದ್ಯುತ್ ಬಿಲ್ / ರೇಷನ್ ಕಾರ್ಡ್ / ಡ್ರೈವಿಂಗ್ ಲೈಸೆನ್ಸ್):",
        "photo-label": "ಪಾಸ್ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋ (2 ಪ್ರತಿಗಳು):",
        "police-label": "ಪೊಲೀಸ್ ಪರಿಶೀಲನೆ ಪ್ರಮಾಣಪತ್ರ (ಸ್ವಯಂಸೇವಕರಿಗೆ):",
        "ngo-cert-label": "ಎನ್ಜಿಒ ನೋಂದಣಿ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ):",
        "recommendation-label": "ಶಿಫಾರಸು ಪತ್ರ (ಯಾವುದಾದರೂ ಇದ್ದರೆ):",
        "review-btn": "ಅರ್ಜಿ ಪರಿಶೀಲಿಸಿ",
        "reset-btn": "ಫಾರ್ಮ್ ಮರುಹೊಂದಿಸಿ",
        "review-title": "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ",
        "edit-btn": "ಅರ್ಜಿ ಸಂಪಾದಿಸಿ",
        "submit-btn": "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
        "confirmation-title": "ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
        "confirmation-text": "ಜನಸಹಾಯ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಪರಾಧ ತಡೆಗಟ್ಟುವ ನೆಟ್ವರ್ಕ್ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ ಮತ್ತು ಶೀಘ್ರದಲ್ಲೇ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುವುದು.",
        "close-confirmation": "ಮುಚ್ಚಿ",
        "contact-title": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        "helpline-label": "ಹೆಲ್ಪ್ಲೈನ್:",
        "helpline-numbers": "100 (ಪೊಲೀಸ್) | 1091 (ಮಹಿಳಾ ಹೆಲ್ಪ್ಲೈನ್) | 1930 (ಸೈಬರ್ ಅಪರಾಧ)",
        "email-contact-label": "ಇಮೇಲ್:",
        "website-label": "ವೆಬ್ಸೈಟ್:",
        "footer-text": "© 2025 ಜನಸಹಾಯ ಸುರಕ್ಷತೆ ಮತ್ತು ಅಪರಾಧ ತಡೆಗಟ್ಟುವ ನೆಟ್ವರ್ಕ್.",
        "rights-text": "ಎಲ್ಲ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಿದೆ."
    }
};

function updateLanguage(language) {
    const elements = document.querySelectorAll('[id]');
    elements.forEach(element => {
        const key = element.id;
        if (translations[language] && translations[language][key]) {
            if (element.tagName === 'INPUT' && element.type === 'text' || 
                element.tagName === 'INPUT' && element.type === 'email' || 
                element.tagName === 'INPUT' && element.type === 'tel' || 
                element.tagName === 'TEXTAREA') {
                element.placeholder = translations[language][key];
            } else if (element.tagName === 'INPUT' && element.type === 'submit' || 
                      element.tagName === 'BUTTON') {
                element.value = translations[language][key];
                if (element.tagName === 'BUTTON') {
                    element.textContent = translations[language][key];
                }
            } else {
                element.textContent = translations[language][key];
            }
        }
    });
}