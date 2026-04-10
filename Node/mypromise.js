const myPromise = new Promise((accept, reject) => {
    const done = Math.random() > 0.5;
    setTimeout(() => {
    if(done) {
        accept("Promise resolved");
    } else {
        reject(new Error("Promise rejected"));
    }}, 1000)
});

function fulfill() {
myPromise
    .then(result => console.log("Success: " + result))
    .catch(error => console.error("Failuer: " + error.message));
}

async function dofulfill() {
    await fulfill();
}

dofulfill();