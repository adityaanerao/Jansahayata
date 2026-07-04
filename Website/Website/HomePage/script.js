document.addEventListener("DOMContentLoaded", async () => {

    const userEmail = sessionStorage.getItem("userEmail");

    if (!userEmail) {
        alert("Please login first");
        window.location.href = "../LoginPage/login.html";
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:8080/api/user/basic-info?email=${userEmail}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user data");
        }

        const data = await response.json();

        document.getElementById("pcFullName").value = data.fullName || "";
        document.getElementById("pcDob").value = data.dob || "";
        document.getElementById("pcGender").value = data.gender || "";
        document.getElementById("pcAadhaar").value = data.aadhaar || "";
        document.getElementById("pcMobile").value = data.mobile || "";
        document.getElementById("pcEmail").value = data.email || "";
        document.getElementById("pcAddress").value = data.address || "";

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load profile data");
    }

});