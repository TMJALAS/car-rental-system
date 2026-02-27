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
    const pickup_location = formData.get('pickup_location').trim();
    const dropoff_location = formData.get('dropoff_location') ? formData.get('dropoff_location').trim() : '';
    const pickup_date = formData.get('pickup_date').trim();
    const pickup_time = formData.get('pickup_time') || '12:00AM';
    const dropoff_date = formData.get('dropoff_date') ? formData.get('dropoff_date').trim() : '';
    const dropoff_time = formData.get('dropoff_time') || '';
    const name = formData.get('name') || 'Guest';
    const email = formData.get('email') || 'guest@example.com';
    const phone = formData.get('phone') || 'Not provided';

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

    // Send to Java backend
    try {
        const response = await fetch('http://localhost:8080/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams(data)
        });
        const result = await response.json();

        if (result.success) {
            if (responseMessage) {
                responseMessage.className = 'alert alert-success';
                responseMessage.textContent = 'Booking request submitted successfully! We will contact you soon.';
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
        
        // Fallback: Save to IndexedDB when Java backend is unavailable
        try {
            const bookingData = {
                car_type: data.car_type,
                pickup_location: data.pickup_location,
                dropoff_location: data.dropoff_location,
                pickup_date: data.pickup_date,
                pickup_time: data.pickup_time,
                dropoff_date: data.dropoff_date,
                dropoff_time: data.dropoff_time,
                name: data.name,
                email: data.email,
                phone: data.phone,
                status: 'pending',
                source: 'offline'
            };
            
            const saved = await db.insertBooking(bookingData);
            
            if (saved) {
                if (responseMessage) {
                    responseMessage.className = 'alert alert-warning';
                    responseMessage.innerHTML = 'Booking saved locally! Your booking will be submitted when the server is available. We will contact you soon.';
                    responseMessage.style.display = 'block';
                } else {
                    alert('Booking saved locally! Your booking will be submitted when the server is available.');
                }
                event.target.reset();
            } else {
                if (responseMessage) {
                    responseMessage.className = 'alert alert-danger';
                    responseMessage.textContent = 'Network error. Please try again.';
                    responseMessage.style.display = 'block';
                } else {
                    alert('Network error. Please try again.');
                }
            }
        } catch (dbError) {
            console.error('Database error:', dbError);
            if (responseMessage) {
                responseMessage.className = 'alert alert-danger';
                responseMessage.textContent = 'Network error. Please try again.';
                responseMessage.style.display = 'block';
            } else {
                alert('Network error. Please try again.');
            }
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
