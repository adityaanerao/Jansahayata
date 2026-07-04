// DOM Elements
const editProfileBtn = document.getElementById('editProfileBtn');
const modal = document.getElementById('editProfileModal');
const closeBtn = modal.querySelector('.close');
const profileEditForm = document.getElementById('profileEditForm');

// Profile display fields
const userName = document.getElementById('fullName');
const fullNameField = document.getElementById('fullName');
const dobField = document.getElementById('dob');
const genderField = document.getElementById('gender');
const mobileField = document.getElementById('mobile');
const emailField = document.getElementById('email');
const addressField = document.getElementById('address');
const schemeNameField = document.getElementById('schemeName');
const profilePicture = document.getElementById('profilePicture');

// Form fields
const editName = document.getElementById('editName');
const editDob = document.getElementById('editDob');
const editGender = document.getElementById('editGender');
const editMobile = document.getElementById('editMobile');
const editEmail = document.getElementById('editEmail');
const editAddress = document.getElementById('editAddress');
const editProfilePic = document.getElementById('editProfilePic');

// Load user data from sessionStorage or localStorage
function loadUserData() {
    const storedData = localStorage.getItem("userData");
    if (!storedData) {
        console.error("No user data found in localStorage.");
        return;
    }

    const userData = JSON.parse(storedData);

    // Update profile display
    userName.textContent = userData.fullName || "User";
    fullNameField.textContent = userData.fullName || "-";
    dobField.textContent = userData.dob || "-";
    genderField.textContent = userData.gender || "-";
    mobileField.textContent = userData.mobile || "-";
    emailField.textContent = userData.email || "-";
    addressField.textContent = userData.address || "-";
    schemeNameField.textContent = userData.schemeName || "-";
    profilePicture.src = userData.profilePic || "https://placehold.co/150x150";

    // Pre-fill edit form
    editName.value = userData.fullName || "";
    editDob.value = userData.dob || "";
    editGender.value = userData.gender || "";
    editMobile.value = userData.mobile || "";
    editEmail.value = userData.email || "";
    editAddress.value = userData.address || "";
}

// Open modal
editProfileBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Submit profile form
document.addEventListener("DOMContentLoaded", async () => {
    const userEmail = sessionStorage.getItem("userEmail");

    if (!userEmail) {
        alert("You are not logged in. Redirecting to login page.");
    window.location.href = "/Login-Form2/index.html";


        return;
    }

    try {

        const response = await fetch(`http://localhost:8080/api/profile/${userEmail}`);
        if (response.ok) {
            const data = await response.json();

            // Fill form fields with user data
            document.getElementById("editName").value = data.editName || "";
            document.getElementById("editDob").value = data.editDob || "";
            document.getElementById("editGender").value = data.editGender || "";
            document.getElementById("editMobile").value = data.editMobile || "";
            document.getElementById("editEmail").value = data.editEmail || "";
            document.getElementById("editAddress").value = data.editAddress || "";

            // Profile pic preview (optional)
            if (data.profilePic) {
                document.getElementById("profilePicPreview").src = `data:image/jpeg;base64,${data.profilePic}`;
            }
        } else {
            alert("Failed to load profile.");
        }
    } catch (error) {
        console.error("Error fetching user data:", error);
        alert("Error loading profile data.");
    }
});


//auto save data




// Load data on page ready
document.addEventListener("DOMContentLoaded", function () {
    const userEmail = localStorage.getItem("userEmail");
 // Replace with dynamic email if needed

    // Fetch user profile data
    fetch(`http://localhost:8080/api/profile/${userEmail}`)
        .then(response => response.json())
        .then(userData => {
            
            
            document.getElementById("fullName").innerText = userData.profile.fullName || '';
            document.getElementById("mobile").innerText = userData.profile.mobile || '';
            document.getElementById("email").innerText = userData.profile.email || '';
        })
        .catch(error => console.error("Failed to fetch user profile:", error));

    // Handle scheme selection and form display
//    document.getElementById("save-btn").addEventListener("click", function () {
//        const selectedSchemes = Array.from(document.querySelectorAll('input[name="scheme"]:checked'))
//            .map(cb => cb.value);

        // Hide all scheme-specific sections
        document.querySelectorAll(".scheme-section").forEach(section => {
            section.style.display = "none";
        });

//        // Show selected schemes
        selectedSchemes.forEach(scheme => {
            const schemeFields = document.getElementById(`${scheme}-fields`);
            if (schemeFields) {
                schemeFields.style.display = "block";
            }
        });

        // Display the form section
        document.getElementById("scheme-form-section").style.display = "block";
    });

    // Submit form data
    const form = document.getElementById("dynamic-forms-section");
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(form);

        const commonData = {
            fullName: formData.get("fullName"),
            gender: formData.get("gender"),
            dob: formData.get("dob"),
            aadhaar: formData.get("aadhaar"),
            mobile: formData.get("mobile"),
            email: formData.get("email"),
            address: formData.get("address"),
            declaration: formData.get("declaration"),
            schemeName: Array.from(document.querySelectorAll('input[name="scheme"]:checked'))
                .map(cb => cb.value)
                .join(", ")
        };

        const schemeSpecificData = {};

        Array.from(document.querySelectorAll('input[name="scheme"]:checked')).forEach(cb => {
            const scheme = cb.value;
            const schemeFields = document.querySelectorAll(`#${scheme}-fields input, #${scheme}-fields select, #${scheme}-fields textarea`);

            schemeSpecificData[scheme] = {};
            schemeFields.forEach(field => {
                schemeSpecificData[scheme][field.name] = field.value;
            });
        });

        const finalData = {
            commonData,
            schemeSpecificData
        };

        fetch("http://localhost:8080/submitSchemeForm", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(finalData)
        })
        .then(response => response.json())
        .then(result => {
            alert("Form submitted successfully!");
            console.log("Server response:", result);
        })
        .catch(error => {
            console.error("Error submitting form:", error);
        });
    });
//});



//apply to schemes
 document.getElementById("applySchemesBtn").addEventListener("click", () => {
     const selectedSchemes = Array.from(document.querySelectorAll('input[name="scheme"]:checked'))
         .map(checkbox => checkbox.value);

     const container = document.getElementById("dynamic-form-container");
     container.innerHTML = ""; // Clear previous forms

     selectedSchemes.forEach(scheme => {
         const form = generateFormForScheme(scheme);
         container.appendChild(form);
     });

     // Scroll to the form section
     document.getElementById("dynamic-forms-section").scrollIntoView({ behavior: 'smooth' });
 });

 function createInput(label, name, type = "text") {
     const wrapper = document.createElement("div");
     wrapper.classList.add("form-group");

     const labelEl = document.createElement("label");
     labelEl.textContent = label;

     const input = document.createElement("input");
     input.type = type;
     input.name = name;
     input.required = true;
     input.classList.add("form-control");

     wrapper.appendChild(labelEl);
     wrapper.appendChild(input);

     return wrapper;
 }

 function createFileInput(label, name) {
     return createInput(label, name, "file");
 }

 function generateFormForScheme(scheme) {
     const formWrapper = document.createElement("form"); // Each scheme in its own <form>
     formWrapper.classList.add("scheme-form");

     const title = document.createElement("h3");
     title.textContent = `${scheme} Application Form`;
     formWrapper.appendChild(title);

     // Common Fields
     const commonFields = [
         ["Full Name", "full_name"],
         ["Gender", "gender"],
         ["Date of Birth", "dob", "date"],
         ["Aadhaar Number", "aadhaar"],
         ["Email", "email", "email"],
         ["Contact Number", "contact"],
         ["Address", "address"],
         ["City", "city"],
         ["District", "district"],
         ["Pincode", "pincode"],
         ["Language", "language"],
         ["Aadhaar Upload", "aadhaar_upload", "file"],
         ["Address Proof Upload", "address_proof", "file"],
         ["Photograph", "photo", "file"],
         ["Declaration", "declaration"]
     ];

     commonFields.forEach(([label, name, type = "text"]) => {
         if (type === "file") {
             formWrapper.appendChild(createFileInput(label, name));
         } else {
             formWrapper.appendChild(createInput(label, name, type));
         }
     });

     // Scheme-Specific Fields
     const schemeFields = {
         "EduSkill4Life": [
             ["Education Level", "education_level"],
             ["Institute Name", "institute_name"],
             ["Marks", "marks"],
             ["Year of Passing", "year_of_passing"],
             ["Course Type", "course_type"],
             ["Skills", "skills"],
             ["Employed", "employed"],
             ["Family Income", "family_income"],
             ["Education Certificate", "edu_cert", "file"],
             ["Skill Certificate", "skill_cert", "file"]
         ],
         "JobConnect": [
             ["Employment Type", "employment_type"],
             ["Organization Name", "organization_name"],
             ["Job Title", "job_title"],
             ["Salary", "salary"],
             ["Years of Experience", "experience_years"],
             ["Income Certificate", "income_certificate", "file"],
             ["Bank Account Details", "bank_account"]
         ],
         "Ready4Disaster": [
             ["Disaster Type", "disaster_type"],
             ["Date of Disaster", "date_of_disaster", "date"],
             ["Property Loss", "property_loss"],
             ["Injury Details", "injury_details"],
             ["Relief Required", "relief_required"],
             ["Supporting Documents", "supporting_documents", "file"]
         ],
         "GreenLiving": [
             ["Entity", "entity"],
             ["Service Type", "service"],
             ["Other Service", "other_service"],
             ["Waste Cert", "waste_cert", "file"],
             ["CTO/NOC", "cto_noc", "file"],
             ["EPR", "epr", "file"],
             ["Previous Contracts", "prev_contracts", "file"]
         ],
         "HealthCareNow": [
             ["Service Type", "service"],
             ["Other Service", "other_service"],
             ["Preferred Date", "preferred_date", "date"],
             ["Emergency Contact Name", "emergency_contact_name"],
             ["Emergency Contact Number", "emergency_contact_number"],
             ["Health Docs", "health_docs", "file"]
         ],
        "Housing4All": [
    ["PAN", "pan"],
    ["Income", "income"],
    ["Category", "category"],
    ["Family Members", "family_members"],
    ["Dependents", "dependents"],
    [
        "Assistance Type",
        "assistance",
        "dropdown",
        [
            "Pradhan Mantri Awas Yojana (PMAY)",
            "MHADA Lottery Scheme",
            "Shivshahi Punarvasan Prakalp Ltd. (SPPL)",
            "Ramai Awas Yojana",
            "Shabari Adivasi Awas Yojana",
            "Balasaheb Thackeray Aapla Ghar Yojana",
            "CIDCO Housing Scheme",
            "PCNTDA Housing Scheme",
            "NMMC Housing Project"
        ]
    ],
    ["Property Owned", "property_owned"],
    ["Property Details", "property_details"],
    ["PAN Card", "pan_card", "file"],
    ["Income Proof", "income_proof", "file"],
    ["Domicile", "domicile", "file"],
    ["Bank Passbook", "bank_passbook", "file"],
    ["Caste Certificate", "caste_cert", "file"]
],


         "LegalHelp4U": [
             ["Issue Type", "issue"],
             ["Issue Description", "issue_description"],
             ["Approached Authority", "approached"],
             ["Authority Details", "authority_details"],
             ["Scheme", "scheme"],
             ["Scheme Details", "scheme_details"],
             ["Documents", "legal_documents", "file"]
         ],
         "SafeStreets": [
             ["Applicant Type", "applicant_type"],
             ["Organization Name", "organization_name"],
             ["Profession", "profession"],
             ["Purpose", "purpose"],
             ["Other Purpose", "other_purpose"],
             ["Police Verification", "police_verification", "file"],
             ["NGO Certificate", "ngo_cert", "file"],
             ["Recommendation Letter", "recommendation_letter", "file"]
         ],
         "Innovate4Good": [
             ["Area Type", "area_type"],
             ["Occupation", "occupation"],
             ["Monthly Income", "monthly_income"],
             ["Purpose", "purpose"],
             ["Govt Scheme", "govt_scheme"],
             ["Aadhaar", "aadhaar_copy", "file"],
             ["Residence Proof", "residence_proof", "file"],
             ["Income Proof", "income_doc", "file"],
             ["Photo", "photo_doc", "file"],
             ["Bank Details", "bank_details", "file"]
         ],
         "MoveEasy": [
             ["Category", "category"],
             ["Purpose", "purpose"],
             ["Other Purpose", "other_purpose"],
             ["Service", "service"],
             ["Other Service", "other_service"],
             ["Schemes", "schemes"],
             ["Aadhaar", "aadhaar_doc", "file"],
             ["Residence", "residence_doc", "file"],
             ["Income", "income_doc", "file"],
             ["Disability", "disability_doc", "file"],
             ["Student ID", "student_id", "file"],
             ["Photo", "photo_doc", "file"]
         ]
     };

     function createDropdown(label, name, options) {
        const wrapper = document.createElement("div");
    
        const labelElement = document.createElement("label");
        labelElement.textContent = label;
        labelElement.htmlFor = name;
        labelElement.className = "block text-sm font-medium text-gray-700 mb-1";
    
        const select = document.createElement("select");
        select.name = name;
        select.id = name;
        select.className = "block w-full rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 bg-white";
    
        // Add a default option
        const defaultOption = document.createElement("option");
        defaultOption.textContent = "-- Select --";
        defaultOption.value = "";
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);
    
        options.forEach(optionText => {
            const option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            select.appendChild(option);
        });
    
        wrapper.appendChild(labelElement);
        wrapper.appendChild(select);
        return wrapper;
    }
    
    
     if (schemeFields[scheme]) {
        schemeFields[scheme].forEach(([label, name, type = "text", options]) => {
            if (type === "file") {
                formWrapper.appendChild(createFileInput(label, name));
            } else if (type === "dropdown") {
                formWrapper.appendChild(createDropdown(label, name, options));
            } else {
                formWrapper.appendChild(createInput(label, name, type));
            }
        });
    }
    

     // Submit Button
     const submitBtn = document.createElement("button");
     submitBtn.type = "submit";
     submitBtn.classList.add("btn", "btn-primary");
     submitBtn.textContent = "Submit Application";
     formWrapper.appendChild(submitBtn);

     // Attach submit event listener to the formWrapper
     formWrapper.addEventListener("submit", function (event) {
         event.preventDefault();

         // Show buffering/loading message
         const loader = document.createElement("div");
         loader.innerText = "Submitting... Please wait";
         loader.id = "loader";
         loader.style = "font-size: 18px; color: blue; margin-top: 10px;";
         formWrapper.appendChild(loader);

         

         // 10-second delay before proceeding
         setTimeout(() => {
             loader.remove(); // remove loader

             alert("Submitting your details. Check your email for further information.");

             // Send email using backend
             const userEmail = localStorage.getItem("userEmail"); // assuming user email stored

             fetch("http://localhost:8080/api/send-email", {
                 method: "POST",
                 headers: {
                     "Content-Type": "application/json",
                 },
                 body: JSON.stringify({
                     to: userEmail,
                     subject: "Jansahayata Application Submitted",
                     body: `Dear ${userName},\n\nThank you for submitting your application to Jansahayata. We have received your form and will process it shortly.\n\nBest regards,\nTeam Jansahayata`,
                 }),
             })
             .then(response => {
                 if (response.ok) {
                     console.log("Email sent successfully");
                 } else {
                     console.error("Failed to send email");
                 }
             })
             .catch(error => {
                 console.error("Error sending email:", error);
             });

             // Optionally submit the form data here if needed
             // Example: send form data to the backend using FormData

         }, 10000); // 10 seconds
     });

     return formWrapper;

 }

