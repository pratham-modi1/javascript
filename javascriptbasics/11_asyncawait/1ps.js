//problem statement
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
    setTimeout(() => {
        datas.push(newdata);
    }, 2000);
}

createdata({ name: "Vivek", Profession: "Software Engineer" });
getDatas();   // Vivek never gets printed as create data runs after get data gets executed
//3 solutions  : callback, promises and async await
