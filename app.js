let clock = document.querySelector("#clock");

const updateClock = () => {
    let now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();
    //Add leading 0 
    hour = hour < 10 ? "0" + hour : hour;
    minute = minute < 10 ? "0" + minute : minute;
    second = second < 10 ? "0" + second : second;
    clock.innerText = `${hour}:${minute}:${second}`;
}
setInterval(updateClock, 1000);
updateClock();