const DB_NAME = "KanbanDB";
const DB_VERSION = 1;

export function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = function () {
            const db = request.result;
            if (!db.objectStoreNames.contains("cards")) {
                db.createObjectStore("cards", {
                    keyPath: "id"
                });
            }

            if (!db.objectStoreNames.contains("syncQueue")) {
                db.createObjectStore("syncQueue", {
                    keyPath: "queueId",
                    autoIncrement: true
                });
            }
        };

        request.onsuccess = function () {
            resolve(request.result);
        };

        request.onerror = function () {
            reject(request.error);
        };
    });
}

function executeRequest(storeName, mode, operation) {
    return openDB().then(db => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, mode);
            const store = transaction.objectStore(storeName);
            const request = operation(store);
            let result;

            request.onsuccess = function () {
                result = request.result;
            };

            request.onerror = function () {
                db.close();
                reject(request.error);
            };

            transaction.oncomplete = function () {
                db.close();
                resolve(result);
            };

            transaction.onerror = function () {
                db.close();
                reject(transaction.error);
            };

            transaction.onabort = function () {
                db.close();
                reject(transaction.error);
            };
        });
    });
}

// Add a record
export function addRecord(storeName, record) {
    return executeRequest(storeName, "readwrite", store => {
        return store.add(record);
    });
}

// Get a record by ID
export function getRecord(storeName, id) {
    return executeRequest(storeName, "readonly", store => {
        return store.get(id);
    });
}

// Get all records
export function getAllRecords(storeName) {
    return executeRequest(storeName, "readonly", store => {
        return store.getAll();
    });
}

// Delete a record
export function deleteRecord(storeName, id) {
    return executeRequest(storeName, "readwrite", store => {
        return store.delete(id);
    });
}

// Update a record
export function updateRecord(storeName, record) {
    return executeRequest(storeName, "readwrite", store => {
        return store.put(record);
    });
}
