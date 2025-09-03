// Booking form validation and handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('bookingForm');
    
    if (form) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isValid = validateBookingForm();
            
            if (isValid) {
                // Store form data in localStorage for the success page
                const formData = new FormData(form);
                const bookingData = {
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    service: formData.get('service'),
                    carMake: formData.get('carMake'),
                    carModel: formData.get('carModel'),
                    fuelType: formData.get('fuelType'),
                    kilometers: formData.get('kilometers'),
                    bookingId: 'AMC' + Date.now().toString().slice(-6)
                };
                
                localStorage.setItem('bookingData', JSON.stringify(bookingData));
                
                // Submit the form
                form.submit();
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
    }
});

function validateBookingForm() {
    let isValid = true;
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const countryCode = document.getElementById('countryCode');
    const phone = document.getElementById('phone');
    const service = document.getElementById('service');
    const carMake = document.getElementById('carMake');
    const carModel = document.getElementById('carModel');
    const fuelType = document.querySelector('input[name="fuelType"]:checked');
    const kilometers = document.getElementById('kilometers');
    
    // Validate name
    if (!validateField(name)) isValid = false;
    
    // Validate email
    if (!validateField(email)) isValid = false;
    
    // Validate country code
    if (!validateField(countryCode)) isValid = false;
    
    // Validate phone
    if (!validateField(phone)) isValid = false;
    
    // Validate service selection
    if (!validateField(service)) isValid = false;
    
    // Validate car make
    if (!validateField(carMake)) isValid = false;
    
    // Validate car model
    if (!validateField(carModel)) isValid = false;
    
    // Validate fuel type
    if (!fuelType) {
        showError('fuelTypeError', 'Please select a fuel type');
        isValid = false;
    } else {
        clearError(document.querySelector('input[name="fuelType"]'));
    }
    
    // Validate kilometers
    if (!validateField(kilometers)) isValid = false;
    
    return isValid;
}

function validateField(field) {
    const fieldName = field.name || field.id;
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'name':
            const namePattern = /^[A-Za-z]+\s+[A-Za-z]+.*$/;
            if (!field.value.trim()) {
                errorMessage = 'Name is required';
                isValid = false;
            } else if (!namePattern.test(field.value.trim())) {
                errorMessage = 'Please enter first name and last name separated by space (alphabets only)';
                isValid = false;
            }
            break;
            
        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!field.value.trim()) {
                errorMessage = 'Email is required';
                isValid = false;
            } else if (!emailPattern.test(field.value.trim())) {
                errorMessage = 'Please enter a valid email address (e.g., xyz@abc.com)';
                isValid = false;
            }
            break;
            
        case 'countryCode':
            if (!field.value || field.value === 'code') {
                errorMessage = 'Please select a country code';
                isValid = false;
            }
            break;
            
        case 'phone':
            const phonePattern = /^\d{10}$/;
            if (!field.value.trim()) {
                errorMessage = 'Phone number is required';
                isValid = false;
            } else if (!phonePattern.test(field.value.trim())) {
                errorMessage = 'Phone number must be exactly 10 digits';
                isValid = false;
            }
            break;
            
        case 'service':
            if (!field.value) {
                errorMessage = 'Please select a service';
                isValid = false;
            }
            break;
            
        case 'carMake':
            if (!field.value.trim()) {
                errorMessage = 'Car make is required';
                isValid = false;
            }
            break;
            
        case 'carModel':
            if (!field.value.trim()) {
                errorMessage = 'Car model is required';
                isValid = false;
            }
            break;
            
        case 'kilometers':
            if (!field.value) {
                errorMessage = 'Kilometers ran is required';
                isValid = false;
            } else if (parseInt(field.value) < 0) {
                errorMessage = 'Kilometers must be a positive number';
                isValid = false;
            }
            break;
    }
    
    if (!isValid) {
        showError(fieldName + 'Error', errorMessage);
        field.classList.add('error');
    } else {
        clearError(field);
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(field) {
    field.classList.remove('error');
    const fieldName = field.name || field.id;
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}