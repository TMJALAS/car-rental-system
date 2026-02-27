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

    // Send to Java backend
    try {
        const response = await fetch('http://localhost:8080/api/contacts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({ name, email, subject, message })
        });
        const result = await response.json();

        if (result.success) {
            responseMessage.className = 'alert alert-success';
            responseMessage.textContent = 'Thank you for your message. We will get back to you soon!';
            responseMessage.style.display = 'block';
            event.target.reset();
        } else {
            responseMessage.className = 'alert alert-danger';
            responseMessage.textContent = result.message || 'Failed to send message. Please try again.';
            responseMessage.style.display = 'block';
        }
    } catch (error) {
        console.error('Error:', error);
        
        // Fallback: Save to IndexedDB when Java backend is unavailable
        try {
            const contactData = {
                name: name,
                email: email,
                subject: subject,
                message: message,
                status: 'pending',
                source: 'offline'
            };
            
            const saved = await db.insertContact(contactData);
            
            if (saved) {
                responseMessage.className = 'alert alert-warning';
                responseMessage.innerHTML = 'Message saved locally! Your message will be submitted when the server is available. We will get back to you soon.';
                responseMessage.style.display = 'block';
                event.target.reset();
            } else {
                responseMessage.className = 'alert alert-danger';
                responseMessage.textContent = 'Network error. Please try again.';
                responseMessage.style.display = 'block';
            }
        } catch (dbError) {
            console.error('Database error:', dbError);
            responseMessage.className = 'alert alert-danger';
            responseMessage.textContent = 'Network error. Please try again.';
            responseMessage.style.display = 'block';
        }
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
    }
});
