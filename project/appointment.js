// Appointment form validation and handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('appointmentForm');
    
    if (form) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        const appointmentDateField = document.getElementById('appointmentDate');
        if (appointmentDateField) {
            appointmentDateField.setAttribute('min', today);
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isValid = validateAppointmentForm();
            
            if (isValid) {
                // Store appointment data in localStorage
                const formData = new FormData(form);
                const bookingData = JSON.parse(localStorage.getItem('bookingData') || '{}');
                
                const appointmentData = {
                    ...bookingData,
                    state: formData.get('state'),
                    city: formData.get('city'),
                    appointmentDate: formData.get('appointmentDate'),
                    sendNotification: formData.get('sendNotification') ? 'Yes' : 'No',
                    address: formData.get('address')
                };
                
                localStorage.setItem('appointmentData', JSON.stringify(appointmentData));
                
                // Submit the form
                form.submit();
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateAppointmentField(this);
            });
            
            input.addEventListener('input', function() {
                clearAppointmentError(this);
            });
        });
    }
});

function validateAppointmentForm() {
    let isValid = true;
    
    const state = document.getElementById('state');
    const city = document.getElementById('city');
    const appointmentDate = document.getElementById('appointmentDate');
    const sendNotification = document.getElementById('sendNotification');
    const address = document.getElementById('address');
    
    // Validate state
    if (!validateAppointmentField(state)) isValid = false;
    
    // Validate city
    if (!validateAppointmentField(city)) isValid = false;
    
    // Validate appointment date
    if (!validateAppointmentField(appointmentDate)) isValid = false;
    
    // Validate send notification checkbox
    if (!sendNotification.checked) {
        showAppointmentError('sendNotificationError', 'You must agree to receive notifications');
        isValid = false;
    } else {
        clearAppointmentError(sendNotification);
    }
    
    // Validate address
    if (!validateAppointmentField(address)) isValid = false;
    
    return isValid;
}

function validateAppointmentField(field) {
    const fieldName = field.name || field.id;
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'state':
            if (!field.value.trim()) {
                errorMessage = 'State is required';
                isValid = false;
            }
            break;
            
        case 'city':
            if (!field.value.trim()) {
                errorMessage = 'City is required';
                isValid = false;
            }
            break;
            
        case 'appointmentDate':
            if (!field.value) {
                errorMessage = 'Appointment date is required';
                isValid = false;
            } else {
                const selectedDate = new Date(field.value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    errorMessage = 'Appointment date must be today or in the future';
                    isValid = false;
                }
            }
            break;
            
        case 'address':
            if (!field.value.trim()) {
                errorMessage = 'Address is required';
                isValid = false;
            } else if (field.value.trim().length < 10) {
                errorMessage = 'Please provide a complete address (minimum 10 characters)';
                isValid = false;
            }
            break;
    }
    
    if (!isValid) {
        showAppointmentError(fieldName + 'Error', errorMessage);
        field.classList.add('error');
    } else {
        clearAppointmentError(field);
    }
    
    return isValid;
}

function showAppointmentError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearAppointmentError(field) {
    field.classList.remove('error');
    const fieldName = field.name || field.id;
    const errorElement = document.getElementById(fieldName + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}