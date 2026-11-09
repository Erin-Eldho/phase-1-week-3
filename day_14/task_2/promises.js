// Promise 1 - resolves
const promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 1 resolved");
    }, 1000);
});

// Promise 2 - rejects
const promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Promise 2 rejected");
    }, 1500);
});

// Promise 3 - resolves
const promise3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 3 resolved");
    }, 500);
});

// Promise 4 - rejects
const promise4 = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Promise 4 rejected");
    }, 2000);
});

// Promise 5 - resolves
const promise5 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 5 resolved");
    }, 1200);
});


async function main() {
    
    /* 1. Display the results of all five Promises */
    console.log("1. Five Promises");
    const results = await Promise.allSettled([
        promise1,
        promise2,
        promise3,
        promise4,
        promise5
    ]);

    results.forEach((result) => {
        if (result.status === "fulfilled") {
            console.log(result.value);
        } else {
            console.log(result.reason);
        }
    });


    /* 2. Chain three dependent Promises */
    console.log("\n2. Promise Chaining");
    function getUser() {
        return new Promise((resolve, reject) => {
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
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve({
                    orderId: orderId,
                    product: "Laptop",
                    price: 50000
                });
            }, 500);
        });
    }

    await getUser()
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

    // Test getOrders with an undefined user ID
    getOrders(undefined)
        .catch((error) => {
            console.log("Undefined ID Test:", error.message);
        }
    );


    /* 3. Promise.all() - waits for all Promises */
    console.log("\n3. Promise.all()");
    const startTime = Date.now();
    const allResults = await Promise.all([
        new Promise((resolve) => {
            setTimeout(() => resolve("Call 1 completed"), 1000);
        }),
        new Promise((resolve) => {
            setTimeout(() => resolve("Call 2 completed"), 500);
        }),
        new Promise((resolve) => {
            setTimeout(() => resolve("Call 3 completed"), 800);
        })
    ]);
    console.log(allResults);
    console.log("Time taken:", Date.now() - startTime, "ms");


    /* 4. Promise.allSettled() - returns both resolved and rejected results */
    console.log("\n4. Promise.allSettled()");
    const settledResults = await Promise.allSettled([
        new Promise((resolve) => {
            setTimeout(() => resolve("Operation successful"), 500);
        }),
        new Promise((resolve, reject) => {
            setTimeout(() => reject("Operation failed"), 700);
        })
    ]);
    console.log(settledResults);


    /* 5. Promise.race() - returns the first settled result */
    console.log("\n5. Promise.race()");
    const raceResult = await Promise.race([
        new Promise((resolve) => {
            setTimeout(() => resolve("First Promise completed"), 300);
        }),
        new Promise((resolve) => {
            setTimeout(() => resolve("Second Promise completed"), 600);
        }),
        new Promise((resolve) => {
            setTimeout(() => resolve("Third Promise completed"), 900);
        })
    ]);
    console.log(raceResult);
}
main();
