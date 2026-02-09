console.log("start");
const set = (ms) => {
  return new Promise((resolve, reject) => {
    if (ms < 1000) {
      reject(`${ms} ms is smaller than 1000 ms`);
    } else {
      setTimeout(() => {
        resolve(`${ms} ms taken`);
      }, ms);
    }
  });
};

const time = async () => {
  try {
    let msg = null;
    msg = await set(1000);
    console.log(msg);

    msg = await set(2000);
    console.log(msg);

    msg = await set(900);
    console.log(msg);
  } catch (err) {
    console.log(err);
  }
  finally{
    console.log('end')
  }
};

time();
// set(1000)
//   .then((msg) => {
//     console.log(msg);
//     return set(2000);
//   })
//   .then((msg) => {
//     console.log(msg);
//     return set(900)
//   })
//   .then((msg)=>{
//     console.log(msg)
//     return set(3000)
//   })
//   .then((msg)=>{
//     console.log(msg)
//   })
//   .catch((err)=>{
//     console.log(err)
//   })
// .finally(()=>{
//     console.log('end')
// })