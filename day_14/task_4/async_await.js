const API_URL = "https://jsonplaceholder.typicode.com";

/* Helper function to fetch JSON */
async function fetchJSON(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}

/* 1. Promise Chaining vs Async/Await */

// Functions used by both approaches
function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 101, name: "John" });
        }, 500);
    });
}

function getOrders(userId) {
    return new Promise((resolve, reject) => {
        if (userId === undefined) {
            reject(new Error("User ID is undefined"));
            return;
        }
        setTimeout(() => {
            resolve({ orderId: 501, userId: userId });
        }, 500);
    });
}

function getOrderDetail(orderId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                orderId: orderId,
                product: "Laptop",
                price: 50000
            });
        }, 500);
    });
}

// Promise chaining approach
function promiseChaining() {
    console.log("Promise Chaining");
    return getUser()
        .then((user) => {
            console.log("User:", user);
            return getOrders(user.id);
        })
        .then((order) => {
            console.log("Order:", order);
            return getOrderDetail(order.orderId);
        })
        .then((details) => {
            console.log("Order Details:", details);
        })
        .catch((error) => {
            console.log("Error:", error.message);
        });
}

// Async/await approach
async function getUserOrders() {
    try {
        console.log("\nAsync/Await");
        const user = await getUser();
        console.log("User:", user);
        const order = await getOrders(user.id);
        console.log("Order:", order);
        const details = await getOrderDetail(order.orderId);
        console.log("Order Details:", details);
    } catch (error) {
        console.log("Error:", error.message);
    }
}


/* 2. Load Dashboard using Promise.all() */
async function loadDashboard(userId) {
    console.log("\n2. Load Dashboard");
    let user;
    let posts;
    let todos;
    try {
        [user, posts, todos] = await Promise.all([
            fetchJSON(`${API_URL}/users/${userId}`),
            fetchJSON(`${API_URL}/posts?userId=${userId}`),
            fetchJSON(`${API_URL}/todos?userId=${userId}`)
        ]);
        console.log("User:", user);
        console.log("Posts:", posts);
        console.log("Todos:", todos);
    } catch (error) {
        console.log("Error fetching dashboard data:", error.message);
        return;
    }

    try {
        if (posts.length === 0) {
            console.log("No posts found for this user.");
            return;
        }
        const comments = await fetchJSON(
            `${API_URL}/comments?postId=${posts[0].id}`
        );
        console.log("First Post Comments:", comments);
    } catch (error) {
        console.log("Error fetching comments:", error.message);
    }
}


/* 3. Sequential vs Parallel Execution */
function delay(time) {
    return new Promise((resolve) => {
        setTimeout(resolve, time);
    });
}

// Sequential execution
async function sequentialExecution() {
    console.log("\n3. Sequential Execution");
    const startTime = Date.now();
    await delay(1000);
    await delay(1000);
    await delay(1000);
    console.log("Sequential Time:", Date.now() - startTime, "ms");
}

// Parallel execution
async function parallelExecution() {
    console.log("\nParallel Execution");
    const startTime = Date.now();
    await Promise.all([
        delay(1000),
        delay(1000),
        delay(1000)
    ]);
    console.log("Parallel Time:", Date.now() - startTime, "ms");
}


/* 4. forEach Async Bug and Fixes */
const items = [1, 2, 3];
async function processItem(item) {
    await delay(500);
    console.log("Processed:", item);
}

// forEach bug - does not wait for async callbacks
async function forEachBug() {
    console.log("\n4. forEach Async Bug");
    items.forEach(async (item) => {
        await processItem(item);
    });
    console.log("forEach completed");
}

// Fix 1 - for...of
async function forOfFix() {
    console.log("\nfor...of Fix");
    for (const item of items) {
        await processItem(item);
    }
    console.log("for...of completed");
}

// Fix 2 - Promise.all() with map()
async function promiseAllFix() {
    console.log("\nPromise.all() with map() Fix");
    await Promise.all(
        items.map(async (item) => {
            await processItem(item);
        })
    );
    console.log("Promise.all completed");
}

/* Execute all tasks */
async function main() {
    // Task 1
    console.log("1. Promise Chaining vs Async/Await");
    await promiseChaining();
    await getUserOrders();

    // Task 2
    await loadDashboard(1);

    // Task 3
    await sequentialExecution();
    await parallelExecution();

    // Task 4
    await forEachBug();

    // Allow the unawaited forEach callbacks to finish
    await delay(600);
    await forOfFix();
    await promiseAllFix();
}

main();
