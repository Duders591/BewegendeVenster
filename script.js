console.log("Javascript succesfully connected!");
const myWindow = window.open("", "", "width=500, height=500");
let i = 1;
setInterval(() => {
if (i == 1) {
    myWindow.moveTo(5000, 0);
    i++;
} else if (i == 2) {
    myWindow.moveTo(5000, 5000);
    i++;
} else if (i == 3) {
    myWindow.moveTo(0, 5000);
    i++;
} else {
    myWindow.moveTo(0, 0);
    i = 1;
}
}, 500)