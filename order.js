function placeOrder(productAvailable){
    return new Promise((resolve,reject)=>{
        console.log("Checking product availability...");
        setTimeout(()=>{
            if(productAvailable){
                resolve("Order placed successfully");
            } else {
                reject("Sorry! Product is out of stock");
            }
        }, 2000);
    });
}


placeOrder(true)
    .then((message)=>{
        console.log(message);
    })
    .catch((error)=>{
        console.log(error);
    })
    .finally(()=>{
        console.log("Order processing completed");
    });