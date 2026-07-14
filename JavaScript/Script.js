/*Feadback*/
document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault(); // prevents the page from refreshing while submitting the form
    
    // gets values from input fields
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    
    // checks that all fields are filled
    if (name && email && message) {
        document.getElementById("responseMessage").innerText = "Thank you, " + name + "! Your feedback has been received.";
        
        // displays an alert after successful submission
        showPopup("Feedback submitted successfully!", "success"); 
        
        document.getElementById("feedbackForm").reset(); // Resets the form after submission
    } else {
        document.getElementById("responseMessage").innerText = "Please fill out all fields.";
        
        // Alert for missing fields using a popup modal
        showPopup("Please fill out all the fields before submitting!", "error");
    }
});

// Function to create and show a popup
function showPopup(message, type) {
    // Check if an existing popup exists and remove it
    let existingPopup = document.getElementById("customPopup");
    if (existingPopup) {
        existingPopup.remove();
    }

    // Create a div for the popup
    let popup = document.createElement("div");
    popup.id = "customPopup";
    popup.style.position = "fixed";
    popup.style.left = "50%";
    popup.style.top = "50%";
    popup.style.transform = "translate(-50%, -50%)";
    popup.style.padding = "15px 20px";
    popup.style.borderRadius = "8px";
    popup.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    popup.style.zIndex = "1000";
    popup.style.textAlign = "center";
    popup.style.minWidth = "250px";
    popup.style.fontSize = "16px";
    popup.style.fontFamily = "Arial, sans-serif";
    
    // Styling based on type (success or error)
    if (type === "success") {
        popup.style.background = "#d4edda";
        popup.style.color = "#155724";
        popup.style.border = "1px solid #c3e6cb";
    } else {
        popup.style.background = "#f8d7da";
        popup.style.color = "#721c24";
        popup.style.border = "1px solid #f5c6cb";
    }

    // Add the message text
    let messageText = document.createElement("p");
    messageText.innerText = message;
    messageText.style.margin = "0";
    messageText.style.paddingBottom = "10px";
    
    // Create a close button
    let closeBtn = document.createElement("button");
    closeBtn.innerText = "OK";
    closeBtn.style.padding = "6px 12px";
    closeBtn.style.border = "none";
    closeBtn.style.cursor = "pointer";
    closeBtn.style.borderRadius = "5px";
    closeBtn.style.fontSize = "14px";
    closeBtn.style.background = "#721c24";
    closeBtn.style.color = "#fff";
    closeBtn.style.transition = "background 0.3s";
    
    closeBtn.onmouseover = function() {
        closeBtn.style.background = "#5a1d1f";
    };
    
    closeBtn.onmouseout = function() {
        closeBtn.style.background = "#721c24";
    };

    // Close the popup when the button is clicked
    closeBtn.onclick = function() {
        popup.style.opacity = "0";
        setTimeout(() => popup.remove(), 300);
    };

    // Append elements
    popup.appendChild(messageText);
    popup.appendChild(closeBtn);
    document.body.appendChild(popup);
}

/*Feadback*/




/*Login*/
function validateLogin() {
    // Get the values of username, password, and rememberMe checkbox
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let rememberMe = document.getElementById("remember").checked;
    
    // Get the error message element to display any validation errors
    let errorMessage = document.getElementById("error-message");

    // Check if either username or password is empty
    if (username === "" || password === "") {
        // Display error message if fields are empty
        errorMessage.textContent = "All fields are required!";
        return; // Stop further execution
    }

    // Check if the username and password are correct (hardcoded for demonstration)
    if (username === "admin" && password === "password123") {
        // Show a success message if login is successful
        alert("Login Successful!");

        // Check if the "Remember Me" checkbox is checked
        if (rememberMe) {
            // Save the username to localStorage if the user wants to be remembered
            localStorage.setItem("rememberedUser", username);
        } else {
            // Remove the remembered user from localStorage if "Remember Me" is unchecked
            localStorage.removeItem("rememberedUser");
        }

        // Redirect to the dashboard page after successful login
        window.location.href = "dashboard.html"; 
    } else {
        // Display an error message if the username or password is incorrect
        errorMessage.textContent = "Invalid Username or Password!";
    }
}

// On page load, check if the user is remembered in localStorage
window.onload = function () {
    // Get the remembered user's username from localStorage
    let rememberedUser = localStorage.getItem("rememberedUser");
    
    // If a remembered user is found, pre-fill the username and check the "Remember Me" checkbox
    if (rememberedUser) {
        document.getElementById("username").value = rememberedUser;
        document.getElementById("remember").checked = true;
    }
};
