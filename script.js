function switchOn(){
document.getElementById("bulbImage").src =
    "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
document.getElementById("catImage").src= "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
document.getElementById("switchStatus").textContent="Switched On"; 
document.getElementById("buttonOn").style.backgroundColor="#2de1a2ff";
document.getElementById("buttonOff").style.backgroundColor="#cbd2d9";
}
function switchOff(){
    document.getElementById("bulbImage").src =
    "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
    document.getElementById("catImage").src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
    document.getElementById("switchStatus").textContent="Switched Off"; 
    document.getElementById("buttonOn").style.backgroundColor= "#cbd2d9";
    document.getElementById("buttonOff").style.backgroundColor="rgba(177, 6, 6, 1)";
}