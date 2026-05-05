const kitchen = function(food){
    return food;

}
//excuter = callback = runlogic
function waiter(food,food){

    console.log("roaming " + food);
    food();
    
}

waiter("burger", kitchen);