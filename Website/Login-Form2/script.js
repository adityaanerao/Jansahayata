// Get the forms and buttons
const loginForm = document.querySelector(".sign-in form");
const createAccountForm = document.querySelector(".sign-up form");
const createAccountLink = document.getElementById("register");
const loginLink = document.getElementById("login");
const loginButton = document.getElementById("login_button");
const signUpButton = document.getElementById("signUp_button");

// Handle form visibility toggle
createAccountLink.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(".container").classList.add("active");
});

loginLink.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(".container").classList.remove("active");
});

// ✅ Event listener for login
loginButton.addEventListener("click", function (e) {
    e.preventDefault();
    loginUser();
});

// ✅ Event listener for signup
signUpButton.addEventListener("click", function (e) {
    e.preventDefault();
    signUpUser();
});
// ✅ Enhanced Login Function with Better Practices
async function loginUser() {
    const loginButton = document.getElementById("login_button");
    try {
        loginButton.disabled = true;
        loginButton.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Logging in...';

        const email = document.getElementById("login_email").value.trim();
        const password = document.getElementById("login_password").value.trim();

        const url = "http://localhost:8080/api/auth/login"; // ✅ No query params here


       const response = await fetch(url, {
                   method: "POST",
                   headers: {
                           "Content-Type": "application/json",
                           "Accept": "application/json" // ✅ This tells Spring you're expecting JSON back
                       },
                   body: JSON.stringify({
                       email: email,
                       password: password
                   }) // ✅ Send JSON body
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        if (data.message === "Login successful") {
            localStorage.setItem("userEmail", email);
            const userData = {
                fullName: response.signup_name,
                dob: response.dob,
                gender: response.gender,
                mobile: response.signup_phone,
                email: response.signup_email,
                address: response.address,
                schemeName: response.schemeName,
//                profilePic: response.profilePic // if available
            };

            // Save to localStorage
            localStorage.setItem("userData", JSON.stringify(userData));
            sessionStorage.setItem("userEmail", data.email); // used for validation
            alert("✅ Login successful!");
            window.location.href = "../Website/HomePage/index.html";
        } else {
            throw new Error(data.message || "Login failed");

        }

    } catch (error) {
        console.error("Login error:", error);
        alert(`❌ ${error.message || "An error occurred during login"}`);
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
}





async function signUpUser() {
     const signUpButton = document.getElementById("signUp_button");
     try {
         signUpButton.disabled = true;
         signUpButton.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Registering...';

         const signUpData = {
             username: document.getElementById("signup_name").value.trim(),
             email: document.getElementById("signup_email").value.trim(),
             phoneNumber: document.getElementById("signup_phone").value.trim(),
             password: document.getElementById("signup_password").value.trim()
         };

         console.log("Sending data:", signUpData); // Debugging - Check payload

         const response = await fetch("http://localhost:8080/api/auth/register", {
             method: "POST",
             mode: "cors",
             credentials: "include",
             headers: {
                 "Content-Type": "application/json",
                 "Accept": "application/json"
             },
             body: JSON.stringify(signUpData)
         });

         // Check content type to handle non-JSON errors
         const contentType = response.headers.get("Content-Type");

         if (!response.ok) {
             let errorMessage = "Registration failed";
             if (contentType && contentType.includes("application/json")) {
                 const errorData = await response.json();
                 errorMessage = errorData.message || errorMessage;
             } else {
                 errorMessage = await response.text();
             }
             throw new Error(errorMessage);
         }

         const data = await response.json(); // Read JSON response only once
         alert("✅ Registration successful!");
         window.location.href = "/Login-Form2/index.html";

     } catch (error) {
         console.error("Registration error:", error);
         alert(`❌ ${error.message || "Registration failed. Please try again."}`);
     } finally {
         signUpButton.disabled = false;
         signUpButton.textContent = "Sign Up";
     }
 }

