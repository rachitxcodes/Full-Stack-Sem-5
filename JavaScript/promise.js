let n1 = Promise.resolve(1);

let n2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(2);
    }, 1000);
});

Promise.any([n1, n2])
    .then((values) => {
        console.log(values);
    })
    .catch((err) => {
        console.error(err);
    });