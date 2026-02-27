 // Database module using IndexedDB for client-side storage
class Database {
    constructor() {
        this.dbName = 'CentalDB';
        this.version = 1;
        this.db = null;
        this.init();
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('contacts')) {
                    db.createObjectStore('contacts', { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('bookings')) {
                    db.createObjectStore('bookings', { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains('cars')) {
                    db.createObjectStore('cars', { keyPath: 'id', autoIncrement: true });
                }
            };
        });
    }

    async insertContact(contact) {
        const transaction = this.db.transaction(['contacts'], 'readwrite');
        const store = transaction.objectStore('contacts');
        contact.created_at = new Date().toISOString();
        return new Promise((resolve, reject) => {
            const request = store.add(contact);
            request.onsuccess = () => resolve(true);
            request.onerror = () => resolve(false);
        });
    }

    async getContacts() {
        const transaction = this.db.transaction(['contacts'], 'readonly');
        const store = transaction.objectStore('contacts');
        return new Promise((resolve) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result.reverse());
        });
    }

    async insertBooking(booking) {
        const transaction = this.db.transaction(['bookings'], 'readwrite');
        const store = transaction.objectStore('bookings');
        booking.created_at = new Date().toISOString();
        return new Promise((resolve, reject) => {
            const request = store.add(booking);
            request.onsuccess = () => resolve(true);
            request.onerror = () => resolve(false);
        });
    }

    async getBookings() {
        const transaction = this.db.transaction(['bookings'], 'readonly');
        const store = transaction.objectStore('bookings');
        return new Promise((resolve) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result.reverse());
        });
    }

    async insertCar(car) {
        const transaction = this.db.transaction(['cars'], 'readwrite');
        const store = transaction.objectStore('cars');
        return new Promise((resolve, reject) => {
            const request = store.add(car);
            request.onsuccess = () => resolve(true);
            request.onerror = () => resolve(false);
        });
    }

    async getCars() {
        const transaction = this.db.transaction(['cars'], 'readonly');
        const store = transaction.objectStore('cars');
        return new Promise((resolve) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
        });
    }

    async getCarById(id) {
        const transaction = this.db.transaction(['cars'], 'readonly');
        const store = transaction.objectStore('cars');
        return new Promise((resolve) => {
            const request = store.get(id);
            request.onsuccess = () => resolve(request.result);
        });
    }

    async updateCar(id, data) {
        const transaction = this.db.transaction(['cars'], 'readwrite');
        const store = transaction.objectStore('cars');
        return new Promise((resolve) => {
            const request = store.get(id);
            request.onsuccess = () => {
                const car = request.result;
                if (car) {
                    Object.assign(car, data);
                    const updateRequest = store.put(car);
                    updateRequest.onsuccess = () => resolve(true);
                    updateRequest.onerror = () => resolve(false);
                } else {
                    resolve(false);
                }
            };
            request.onerror = () => resolve(false);
        });
    }

    async deleteCar(id) {
        const transaction = this.db.transaction(['cars'], 'readwrite');
        const store = transaction.objectStore('cars');
        return new Promise((resolve) => {
            const request = store.delete(id);
            request.onsuccess = () => resolve(true);
            request.onerror = () => resolve(false);
        });
    }
}

const db = new Database();
