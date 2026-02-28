// Booking form handler
async function handleBookingForm(event) {
    event.preventDefault();

    const submitBtn = event.target.querySelector('button[type="submit"]') || document.getElementById('bookNowBtn');
    const responseMessage = document.getElementById('bookingResponseMessage');
    const originalText = submitBtn.textContent;

    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.textContent = 'Booking...';

    // Clear previous messages
    if (responseMessage) responseMessage.style.display = 'none';

    const formData = new FormData(event.target);
    const car_type = formData.get('car_type') || formData.get('select') || 'Not specified';
    const pickup_location = formData.get('pickup_location') ? formData.get('pickup_location').trim() : '';
    const dropoff_location = formData.get('dropoff_location') ? formData.get('dropoff_location').trim() : '';
    const pickup_date = formData.get('pickup_date') ? formData.get('pickup_date').trim() : '';
    const pickup_time = formData.get('pickup_time') || '12:00';
    const dropoff_date = formData.get('dropoff_date') ? formData.get('dropoff_date').trim() : '';
    const dropoff_time = formData.get('dropoff_time') || '';
    const name = formData.get('name') ? formData.get('name').trim() : '';
    const email = formData.get('email') ? formData.get('email').trim() : '';
    const phone = formData.get('phone') ? formData.get('phone').trim() : '';

    // Validation
    const errors = [];
    if (!car_type || car_type === 'Select Your Car type') errors.push('Car type is required');
    if (!pickup_location) errors.push('Pickup location is required');
    if (!pickup_date) errors.push('Pickup date is required');
    if (!pickup_time) errors.push('Pickup time is required');
    if (!name) errors.push('Name is required');
    if (!email) errors.push('Email is required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');
    if (!phone) errors.push('Phone number is required');

    if (errors.length > 0) {
        if (responseMessage) {
            responseMessage.className = 'alert alert-danger';
            responseMessage.textContent = 'Errors: ' + errors.join(', ');
            responseMessage.style.display = 'block';
        } else {
            alert('Errors: ' + errors.join(', '));
        }
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        return;
    }

    // Prepare data
    const data = {
        car_type,
        pickup_location,
        dropoff_location: dropoff_location || null,
        pickup_date,
        pickup_time,
        dropoff_date: dropoff_date || null,
        dropoff_time: dropoff_time || null,
        name,
        email,
        phone
    };

    // Send to PHP backend
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
        const response = await fetch('booking_handler.php', {
            method: 'POST',
            body: new URLSearchParams(data),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        // Check if response is OK
        if (!response.ok) {
            throw new Error('Server returned error: ' + response.status + ' ' + response.statusText);
        }

        // Check content type
        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            throw new Error('Invalid response format from server');
        }

        const result = await response.json();

        if (result.success) {
            if (responseMessage) {
                responseMessage.className = 'alert alert-success';
                responseMessage.textContent = result.message || 'Booking request submitted successfully! We will contact you soon.';
                responseMessage.style.display = 'block';
            } else {
                alert('Booking request submitted successfully! We will contact you soon.');
            }
            event.target.reset();
        } else {
            if (responseMessage) {
                responseMessage.className = 'alert alert-danger';
                responseMessage.textContent = result.message || 'Failed to submit booking request. Please try again.';
                responseMessage.style.display = 'block';
            } else {
                alert(result.message || 'Failed to submit booking request. Please try again.');
            }
        }
    } catch (error) {
        console.error('Error:', error);

        let errorMessage = 'An unexpected error occurred. Please try again.';

        if (error.name === 'AbortError') {
            errorMessage = 'Request timed out. Please check if XAMPP Apache is running and try again.';
        } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            errorMessage = 'Cannot connect to server. Please make sure:\n1. XAMPP Apache is running\n2. You are accessing the site via http://localhost\n3. The booking_handler.php file exists';
        } else if (error.message.includes('Invalid response format')) {
            errorMessage = 'Server returned an invalid response. Please check PHP configuration.';
        } else {
            errorMessage = 'Error: ' + error.message;
        }

        if (responseMessage) {
            responseMessage.className = 'alert alert-danger';
            responseMessage.textContent = errorMessage;
            responseMessage.style.display = 'block';
        } else {
            alert(errorMessage);
        }
    }

    // Re-enable button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
}

// Attach to forms
document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingForm);
    }

    // Also attach to the carousel form button
    const bookNowBtn = document.getElementById('bookNowBtn');
    if (bookNowBtn) {
        bookNowBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const form = bookNowBtn.closest('form');
            if (form) {
                handleBookingForm({ target: form, preventDefault: () => {} });
            }
        });
    }
});
