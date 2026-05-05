const curvegrade = function(score){
    return score + 5;
}
const passFail = function(score){
    return score>= 60 ? "pass" : "fail";
};

function processStudent(score, logicfunction){//58
    let result = logicfunction(score);//58
    console.log("Processing Result: " + result);//58

}
processStudent(58, passFail);
processStudent(58, curvegrade);