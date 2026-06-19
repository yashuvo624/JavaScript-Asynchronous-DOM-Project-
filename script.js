// Function Execution Context Example

document.getElementById("executionBtn")
    .addEventListener("click", () => {

        function greet() {
            return "Function Execution Context Created";
        }

        document.getElementById("executionOutput")
            .textContent = greet();
    });

//Event Loop Section 
document.getElementById("eventLoopBtn")
    .addEventListener("click", () => {

        document.getElementById("eventLoopOutput")
            .textContent = "Waiting...";

        setTimeout(() => {

            document.getElementById("eventLoopOutput")
                .textContent =
                "Executed through Event Loop";

        }, 2000);

    });

//setTimeout & setInterval Section
document.getElementById("helloBtn")
    .addEventListener("click", () => {

        setTimeout(() => {

            document.getElementById("helloOutput")
                .textContent =
                "Hello World";

        }, 3000);

    });

setInterval(() => {

    document.getElementById("clock")
        .textContent =
        new Date().toLocaleTimeString();

}, 1000);

//CALLBACK HELL Section

document.getElementById("callbackBtn")
    .addEventListener("click", () => {

        function greet(callback) {

            callback();

        }

        greet(() => {

            document.getElementById("callbackOutput")
                .textContent =
                "Callback Function Executed";

        });

    });

//promise Section
document.getElementById("promiseBtn")
    .addEventListener("click", () => {

        const promise =
            new Promise((resolve) => {

                setTimeout(() => {

                    resolve("Promise Fulfilled");

                }, 2000);

            });

        promise
            .then((data) => {

                document.getElementById("promiseOutput")
                    .textContent = data;

            });

    });

//async/await Section
document.getElementById("asyncBtn")
    .addEventListener("click", async () => {

        function getData() {

            return new Promise((resolve) => {

                setTimeout(() => {

                    resolve("Data Loaded");

                }, 2000);

            });

        }

        const data = await getData();

        document.getElementById("asyncOutput")
            .textContent = data;

    });
