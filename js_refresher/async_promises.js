const fetchData = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data fetched successfully!");
    }, 1500);
  });

  return promise;
};

setTimeout(() => {
  console.log("Timer is done!");
  fetchData().then((message) => {
    console.log(message);
  });
}, 2000);

console.log("This is a message before the timer.");
