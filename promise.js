function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Student Details Received");
        }, 2000);
    });
}
async function dispaly(){
    console.log("Fetchinf Data...");
    let result=await getData();
    console.log(result);
    console.log("Data Displayed");
}