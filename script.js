// variables for 
/*
map showing csun map
steps for various coordinates
startTime for the timer in seconds
points for correct and incorrect answers
timer for saving the time in seconds
*/
let map;
let steps = 0;
let points = 0;
let startTime = null;
let timer = null;
// coordinates for the csun buildings
/*
from google maps (right click for seeing of coordinates)
north must be higher than south
east must be higher than west
and the name of these buildings
borders are north,south,east, west
*/
let locationOne = { name: "Chicano House", borders: { north: 34.242544, south: 34.242466, east: -118.529862, west: -118.530037}};
let locationTwo = { name: "Sequoia Hall (Health & Human)", borders: { north: 34.240774, south: 34.240147, east: -118.527611, west: -118.528423}};
let locationThree = { name: "Bayramian Hall", borders: { north: 34.240371, south: 34.240234, east: -118.531242, west: -118.531329}};
let locationFour = { name: "Arbor Grill", borders: { north: 34.241315, south: 34.241039, east: -118.529557, west: -118.529767}};
let locationFive = { name: "Magnolia Hall", borders: { north: 34.239638, south: 34.239203, east: -118.528155, west: -118.528410}};
// array for all coordinates 
// its for showing all building locations
let locations = [locationOne, locationTwo, locationThree, locationFour, locationFive];
// function question for all building locations 
// each step(0 - 4) in the array has a location and coordinates 
function showQuestion() {
    $("#question").text("Where is the following location: " + locations[steps].name + " ?");
}
// thats the callback function for google maps
function initMap() {
    // using the google structure for initMap from the google maps documentary
    map = new google.maps.Map(document.querySelector(".map"), {
        center: {lat: 34.2405, lng: -118.5290},
        zoom: 17,
        // disable other ui actions
        disableDefaultUI: true,
        // disable the moving with the cursor
        gestureHandling: "none"
    });
    // execute showquestion function
    showQuestion();
    // event listener for double click 
    map.addListener("dblclick", questionAnswer);
}

function questionAnswer(event) {
    if (steps == locations.length) {
        return
    }
    if (timer == null) {
        startTimer();
    }

    let border = locations[steps].borders;
    let building = new google.maps.LatLngBounds (
        {lat: border.south, lng: border.west },
        {lat: border.north, lng: border.east}
    );

    if (building.contains(event.latLng)) {
        $("#result").append('<div class="correct">' + locations[steps].name + 'Answer is correct</div>');
        drawArea(border, "green");
        points = points + 1;
    }else {
        $("#result").append('<div class="wrong">' + locations[steps].name + ': Wrong location</div>');
        drawArea(border, "red");
    }

    steps = steps + 1;

    if (steps < locations.length) {
        showQuestion();
    } else {
        clearInterval(timer);
        $("#question").text("Quiz finished");
        $("#result").text(points + " Correct! " + (locations.length - points) + " Incorrect." + "(" + startTime + ")");
    }
}

function drawArea(borders, color){
    new google.maps.Rectangle({
        map: map,
        bounds: borders,
        strokeColor: color,
        fillColor: color,
        fillOpacity: 0.35,
        clickable: false
    });
}

function startTimer() {
    timer = setInterval(function() {
        startTime = startTime + 1;
        $("#timer").text("Time: " + startTime);
    }, 1000);
}

