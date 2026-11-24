const API_URL = "https://jsonplaceholder.typicode.com/posts";

/* 1. Fetch posts and log response status and headers */
async function fetchPosts() {
    try {
        const response = await fetch(API_URL);
        console.log("1. Fetch Posts");
        console.log("Status:", response.status);
        console.log("Status Text:", response.statusText);
        console.log("Response Headers:");
        response.headers.forEach((value, key) => {
            console.log(`${key}: ${value}`);
        });
        if (!response.ok) {
            throw new HttpError(response.status, response.statusText);
        }
        const posts = await response.json();
        console.log("Posts:", posts);
    } catch (error) {
        console.log("Error:", error.message);
    }
}


/* 2. Custom HttpError class and fetchJSON wrapper */
class HttpError extends Error {
    constructor(status, statusText) {
        super(`HTTP Error ${status}: ${statusText}`);
        this.name = "HttpError";
        this.status = status;
    }
}

async function fetchJSON(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new HttpError(response.status, response.statusText);
    }
    return response.json();
}


/* 3. POST a new post */
async function createPost() {
    try {
        console.log("\n2. POST New Post");
        const newPost = {
            title: "Learning Fetch API",
            body: "Practicing POST requests using JavaScript.",
            userId: 1
        };
        const createdPost = await fetchJSON(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        });
        console.log("Created Post:", createdPost);
    } catch (error) {
        console.log("Error:", error.message);
    }
}


/* 4. AbortController - 5 second timeout */
async function fetchWithTimeout() {
    console.log("\n3. Fetch with 5-second Timeout");
    const controller = new AbortController();
    const timeout = setTimeout(() => {
        controller.abort();
    }, 5000);
    try {
        const posts = await fetchJSON(API_URL, {
            signal: controller.signal
        });

        console.log("Fetch completed successfully.");
        console.log("Posts received:", posts.length);
    } catch (error) {
        if (error.name === "AbortError") {
            console.log("Request timed out. Please try again.");
        } else {
            console.log("Error:", error.message);
        }
    } finally {
        clearTimeout(timeout);
    }
}


/* Execute all operations */
async function main() {
    await fetchPosts();
    await createPost();
    await fetchWithTimeout();
}
main();
