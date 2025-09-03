// Display booking confirmation details
document.addEventListener('DOMContentLoaded', function() {
    const appointmentData = JSON.parse(localStorage.getItem('appointmentData') || '{}');
    
    if (Object.keys(appointmentData).length > 0) {
        // Display booking details
        const bookingIdElement = document.getElementById('bookingId');
        const selectedServiceElement = document.getElementById('selectedService');
        const vehicleInfoElement = document.getElementById('vehicleInfo');
        const appointmentDateElement = document.getElementById('appointmentDate');
        const locationElement = document.getElementById('location');
        
        if (bookingIdElement) {
            bookingIdElement.textContent = appointmentData.bookingId || 'AMC' + Date.now().toString().slice(-6);
        }
        
        if (selectedServiceElement) {
            selectedServiceElement.textContent = appointmentData.service || 'N/A';
        }
        
        if (vehicleInfoElement) {
            const vehicle = `${appointmentData.carMake || ''} ${appointmentData.carModel || ''} (${appointmentData.fuelType || ''})`.trim();
            vehicleInfoElement.textContent = vehicle || 'N/A';
        }
        
        if (appointmentDateElement) {
            const date = appointmentData.appointmentDate;
            if (date) {
                const formattedDate = new Date(date).toLocaleDateString('en-IN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });
                appointmentDateElement.textContent = formattedDate;
            } else {
                appointmentDateElement.textContent = 'N/A';
            }
        }
        
        if (locationElement) {
            const location = `${appointmentData.city || ''}, ${appointmentData.state || ''}`.trim();
            locationElement.textContent = location || 'N/A';
        }
        
        // Clear stored data after displaying
        localStorage.removeItem('bookingData');
        localStorage.removeItem('appointmentData');
    } else {
        // If no booking data found, show default message
        const bookingDetails = document.getElementById('bookingDetails');
        if (bookingDetails) {
            bookingDetails.innerHTML = `
                <h2>Booking Details</h2>
                <p>Your booking has been confirmed. You will receive a confirmation email shortly.</p>
            `;
        }
    }
});