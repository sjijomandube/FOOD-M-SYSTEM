/* ======================================
   FOOD DONATION MANAGEMENT SYSTEM
   Main JavaScript File
   ====================================== */

// ======================================
// FUNCTION 1: VALIDATE DONATION FORM
// Uses: Parameters, Conditional Structure, 
//       IO Processing, Local Variables,
//       Alert Message
// ======================================
function validateDonationForm() {
    // Local variable declarations
    var donationID = document.getElementById('donationID').value.trim();
    var donorName = document.getElementById('donorName').value.trim();
    var contactNumber = document.getElementById('contactNumber').value.trim();
    var foodType = document.getElementById('foodType').value.trim();
    var quantity = parseFloat(document.getElementById('quantity').value);
    var donationDate = document.getElementById('donationDate').value;
    var messageBox = document.getElementById('donationMessage');

    // Conditional structure to check all fields
    if (donationID === '') {
        showMessage(messageBox, 'Please enter the Donation ID.', 'error');
        return false;
    }

    if (donorName === '') {
        showMessage(messageBox, 'Please enter the Donor Name.', 'error');
        return false;
    }

    if (contactNumber === '') {
        showMessage(messageBox, 'Please enter the Contact Number.', 'error');
        return false;
    }

    if (foodType === '') {
        showMessage(messageBox, 'Please enter the Food Type.', 'error');
        return false;
    }

    // Validate quantity - must be a positive number
    if (isNaN(quantity) || quantity <= 0) {
        showMessage(messageBox, 'Please enter a valid quantity (must be greater than 0).', 'error');
        return false;
    }

    if (donationDate === '') {
        showMessage(messageBox, 'Please select a Donation Date.', 'error');
        return false;
    }

    // Get selected food category from radio buttons
    var foodCategory = document.querySelector('input[name="foodCategory"]:checked');
    var selectedCategory = foodCategory ? foodCategory.value : 'Not specified';

    // Get selected food conditions from checkboxes
    var checkboxes = document.querySelectorAll('input[name="foodCondition"]:checked');
    var conditions = [];
    for (var i = 0; i < checkboxes.length; i++) {
        conditions.push(checkboxes[i].value);
    }
    var selectedConditions = conditions.length > 0 ? conditions.join(', ') : 'None selected';

    // Display success message with all details (IO Processing)
    var successMessage = '✅ Donation Saved Successfully!\n\n';
    successMessage += '📋 Donation ID: ' + donationID + '\n';
    successMessage += '👤 Donor Name: ' + donorName + '\n';
    successMessage += '📞 Contact: ' + contactNumber + '\n';
    successMessage += '🍽️ Food Type: ' + foodType + '\n';
    successMessage += '⚖️ Quantity: ' + quantity + ' kg\n';
    successMessage += '📅 Date: ' + donationDate + '\n';
    successMessage += '🏷️ Category: ' + selectedCategory + '\n';
    successMessage += '📦 Conditions: ' + selectedConditions;

    // Alert message box (requirement: at least one alert)
    alert(successMessage);

    showMessage(messageBox, '✅ Donation saved successfully!', 'success');
    return false; // Prevent actual form submission
}

// ======================================
// FUNCTION 2: CLEAR DONATION FORM
// Uses: Iteration Structure, IO Processing
// ======================================
function clearDonationForm() {
    // Get all input fields in the donation form
    var inputs = document.querySelectorAll('#donationForm input');

    // Iteration structure to loop through all inputs
    for (var i = 0; i < inputs.length; i++) {
        var input = inputs[i];

        // Conditional structure to handle different input types
        if (input.type === 'text' || input.type === 'number') {
            input.value = '';
        } else if (input.type === 'date') {
            input.value = '';
        } else if (input.type === 'radio') {
            input.checked = false;
        } else if (input.type === 'checkbox') {
            input.checked = false;
        }
    }

    // Clear message box
    var messageBox = document.getElementById('donationMessage');
    messageBox.style.display = 'none';
    messageBox.className = 'message-box';

    // Show confirmation
    alert('Form has been cleared.');
}

// ======================================
// FUNCTION 3: VALIDATE DISTRIBUTION FORM
// Uses: Parameters, Conditional Structure,
//       IO Processing, Local Variables
// ======================================
function validateDistributionForm() {
    // Local variable declarations
    var distributionID = document.getElementById('distributionID').value.trim();
    var recipientName = document.getElementById('recipientName').value.trim();
    var location = document.getElementById('location').value.trim();
    var foodType = document.getElementById('foodTypeDist').value.trim();
    var quantity = parseFloat(document.getElementById('quantityDist').value);
    var distributionDate = document.getElementById('distributionDate').value;
    var deliveredBy = document.getElementById('deliveredBy').value.trim();
    var messageBox = document.getElementById('distributionMessage');

    // Conditional structure to check all fields
    if (distributionID === '') {
        showMessage(messageBox, 'Please enter the Distribution ID.', 'error');
        return false;
    }

    if (recipientName === '') {
        showMessage(messageBox, 'Please enter the Recipient Name.', 'error');
        return false;
    }

    if (location === '') {
        showMessage(messageBox, 'Please enter the Location.', 'error');
        return false;
    }

    if (foodType === '') {
        showMessage(messageBox, 'Please enter the Food Type.', 'error');
        return false;
    }

    if (isNaN(quantity) || quantity <= 0) {
        showMessage(messageBox, 'Please enter a valid quantity (must be greater than 0).', 'error');
        return false;
    }

    if (distributionDate === '') {
        showMessage(messageBox, 'Please select a Distribution Date.', 'error');
        return false;
    }

    if (deliveredBy === '') {
        showMessage(messageBox, 'Please enter the staff name who delivered.', 'error');
        return false;
    }

    // Success message
    var successMessage = '✅ Distribution Record Updated!\n\n';
    successMessage += '📋 Distribution ID: ' + distributionID + '\n';
    successMessage += '👤 Recipient: ' + recipientName + '\n';
    successMessage += '📍 Location: ' + location + '\n';
    successMessage += '🍽️ Food: ' + foodType + '\n';
    successMessage += '⚖️ Quantity: ' + quantity + ' kg\n';
    successMessage += '📅 Date: ' + distributionDate + '\n';
    successMessage += '🚚 Delivered By: ' + deliveredBy;

    alert(successMessage);

    showMessage(messageBox, '✅ Distribution record updated successfully!', 'success');
    return false;
}

// ======================================
// FUNCTION 4: SHOW MESSAGE
// Used by other functions
// ======================================
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = 'message-box ' + type;
    element.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(function () {
        element.style.display = 'none';
    }, 5000);
}

// ======================================
// FUNCTION 5: GENERATE DISTRIBUTION REPORT
// ======================================
function generateDistributionReport() {
    alert('📊 Distribution Report Generated Successfully!\n\nTotal Records: 4\nTotal Quantity: 115 kg\n\nReport sent to: admin@fooddonation.co.za');
}

// ======================================
// FUNCTION 6: GENERATE ADMIN REPORT
// ======================================
function generateAdminReport() {
    alert('📊 Admin Report Generated Successfully!\n\nTotal Donations: 120\nTotal Distributions: 85\nTotal Recipients: 10\nVolunteers: 5\n\nReport sent to: admin@fooddonation.co.za');
}

// ======================================
// FUNCTION 7: MANAGE USERS
// ======================================
function manageUsers() {
    alert('👥 User Management Panel\n\n1. Add New User\n2. Edit User\n3. Delete User\n4. View All Users\n\nClick OK to continue...');
}

// ======================================
// FUNCTION 8: LOGOUT
// ======================================
function logout() {
    var confirmLogout = confirm('Are you sure you want to logout?');
    if (confirmLogout) {
        alert('👋 Logged out successfully!');
        window.location.href = 'index.html';
    }
}