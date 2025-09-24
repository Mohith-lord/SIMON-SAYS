function saveToDb(data) {
    return new Promise((resolve, reject) => {
        let speed = Math.floor(Math.random() * 10);
        if (speed < 4) {
            resolve("Success: Data saved to DB - " + data);
        }
        else {
            reject("Error: Failed to save data to DB - " + data);
        }
    });
}

let result = saveToDb("Mohith Narayana");

result.then(() => {
    console.log("promise was resolved");
})
.catch(() => {
    console.log("promise was rejected");
});