const datas = [
    { name: "Ajay", Profession: "Software Engineer" },
    { name: "Anuj", Profession: "Software Engineer" }
];

function getDatas() {
    setTimeout(() => {
        let output = "";
        datas.forEach((data) => {
            output += `<li>${data.name}</li>`;
        });
        document.body.innerHTML = output;
    }, 1000);
}

function createdata(newdata) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            datas.push(newdata);

            let error = false;

            if (!error) {
                resolve();
            } else {
                reject("Something went wrong");
            }
        }, 2000);
    });
}

// ⭐ Async / Await (BEST READABILITY), debugg, errorhandling, controlflow,nesting none
async function init() {
    try {
        await createdata({ name: "Vivek", Profession: "Software Engineer" });
        getDatas();   // runs AFTER data is added
    } catch (error) {
        console.log(error);
    }
}

// call the async function
init();
