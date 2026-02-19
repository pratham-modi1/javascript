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
                reject("kuch sahi nahi hai...");
            }
        }, 2000);
    });
}

// Promise consumption
createdata({ name: "Vivek", Profession: "Software Engineer" })
    .then(getDatas)
    .catch((err) => {
        console.log(err);
    });
//async await is more readable