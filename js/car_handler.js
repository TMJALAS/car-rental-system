// Car handler functions - Updated to use Spring Boot REST API
const API_BASE_URL = 'http://localhost:8080/api';

async function getCar(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/cars/${id}`);
        if (response.ok) {
            const data = await response.json();
            return { success: true, car: data };
        } else {
            return { success: false, message: 'Car not found' };
        }
    } catch (error) {
        return { success: false, message: 'Failed to fetch car: ' + error.message };
    }
}

async function addCar(data) {
    const { name, type, price, image } = data;
    if (!name || !type || price <= 0) {
        return { success: false, message: 'Name, type, and price are required' };
    }

    try {
        const response = await fetch(`${API_BASE_URL}/cars`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                type,
                pricePerDay: parseFloat(price),
                image,
                available: true
            })
        });

        const result = await response.json();
        if (response.ok && result.success) {
            return { success: true, message: 'Car added successfully' };
        } else {
            return { success: false, message: result.message || 'Failed to add car' };
        }
    } catch (error) {
        return { success: false, message: 'Failed to add car: ' + error.message };
    }
}

async function updateCar(data) {
    const { id, name, type, price, image, available } = data;
    if (!id || !name || !type || price <= 0) {
        return { success: false, message: 'Invalid data provided' };
    }

    try {
        const response = await fetch(`${API_BASE_URL}/cars/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                type,
                pricePerDay: parseFloat(price),
                image,
                available: available
            })
        });

        const result = await response.json();
        if (response.ok && result.success) {
            return { success: true, message: 'Car updated successfully' };
        } else {
            return { success: false, message: result.message || 'Failed to update car' };
        }
    } catch (error) {
        return { success: false, message: 'Failed to update car: ' + error.message };
    }
}

async function deleteCar(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/cars/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        if (response.ok && result.success) {
            return { success: true, message: 'Car deleted successfully' };
        } else {
            return { success: false, message: result.message || 'Failed to delete car' };
        }
    } catch (error) {
        return { success: false, message: 'Failed to delete car: ' + error.message };
    }
}

async function listCars() {
    try {
        const response = await fetch(`${API_BASE_URL}/cars`);
        const result = await response.json();
        if (response.ok && result.success) {
            return { success: true, cars: result.data };
        } else {
            return { success: false, message: result.message || 'Failed to fetch cars' };
        }
    } catch (error) {
        return { success: false, cars: [], message: 'Failed to fetch cars: ' + error.message };
    }
}

// For handling requests, these functions can be called directly from frontend
