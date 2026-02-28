// Contact form handler
async function handleContactForm(event) {
    event.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const responseMessage = document.getElementById('responseMessage');
    const originalText = submitBtn.textContent;

    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Clear previous messages
    responseMessage.style.display = 'none';

    const formData = new FormData(event.target);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim();
    const message = formData.get('message').trim();

    // Validation
    const errors = [];
    if (!name) errors.push('Name is required');
    if (!email) errors.push('Email is required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');
    if (!subject) errors.push('Subject is required');
    if (!message) errors.push('Message is required');

    if (errors.length > 0) {
        responseMessage.className = 'alert alert-danger';
        responseMessage.textContent = 'Errors: ' + errors.join(', ');
        responseMessage.style.display = 'block';
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        return;
    }

    // Send to PHP backend
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
        const response = await fetch('contact_handler.php', {
            method: 'POST',
            body: new URLSearchParams({ name, email, subject, message }),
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
            responseMessage.className = 'alert alert-success';
            responseMessage.textContent = result.message || 'Thank you for your message. We will get back to you soon!';
            responseMessage.style.display = 'block';
            event.target.reset();
        } else {
            responseMessage.className = 'alert alert-danger';
            responseMessage.textContent = result.message || 'Failed to send message. Please try again.';
            responseMessage.style.display = 'block';
        }
    } catch (error) {
        console.error('Contact form error:', error);

        let errorMessage = 'An unexpected error occurred. Please try again.';

        if (error.name === 'AbortError') {
            errorMessage = 'Request timed out. Please check if XAMPP Apache is running and try again.';
        } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            errorMessage = 'Cannot connect to server. Please make sure:\n1. XAMPP Apache is running\n2. You are accessing the site via http://localhost\n3. The contact_handler.php file exists';
        } else if (error.message.includes('Invalid response format')) {
            errorMessage = 'Server returned an invalid response. Please check PHP configuration.';
        } else {
            errorMessage = 'Error: ' + error.message;
        }

        responseMessage.className = 'alert alert-danger';
        responseMessage.textContent = errorMessage;
        responseMessage.style.display = 'block';
    }

    // Re-enable button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
}

// Attach to form if exists
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
        console.log('Contact form handler attached');
    } else {
        console.error('Contact form not found');
    }
});
