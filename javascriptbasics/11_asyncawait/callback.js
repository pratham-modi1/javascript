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

function createdata(newdata, callback) {
    setTimeout(() => {
        datas.push(newdata);
        callback();   // call AFTER data is added
    }, 2000);
}

createdata(
    { name: "Vivek", Profession: "Software Engineer" },
    getDatas
);
//but using this we can face issue of callback hell ie too much nesting + poor readability