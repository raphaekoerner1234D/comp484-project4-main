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
let startTime = 0;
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
// function for checking answers (correct or incorrect)
function questionAnswer(event) {
    // ends when the steps have reached the end
    if (steps == locations.length) {
        return
    }
    // timer is starting when its null
    if (timer == null) {
        startTimer();
    }
    // get the coordinates from the borders (north, south, east and west)
    // necessary for drawing rectangles
    let border = locations[steps].borders;
    let building = new google.maps.LatLngBounds (
        {lat: border.south, lng: border.west },
        {lat: border.north, lng: border.east}
    );
    // using coordinates and check if a answer is correct or not
    // draw an rectangle at that position and mark it as green if its correct
    // write it in the textbar on the left side
    if (building.contains(event.latLng)) {
        $("#result").append('<div class="correct">' + locations[steps].name + 'Answer is correct</div>');
        const rectangle = new google.maps.Rectangle({
            map: map,
            bounds: border,
            strokeColor: "green",
            fillColor: "green",
            fillOpacity: 0.35
        });
        points = points + 1;
    }else {
        // if it is the wrong location then mark it as red
        // draw an rectangle at that position
        // show if its correct or incorrect on the left side
        $("#result").append('<div class="wrong">' + locations[steps].name + ': Wrong location</div>');
        const rectangle = new google.maps.Rectangle({
            map: map,
            bounds: border,
            strokeColor: "red",
            fillColor: "red",
            fillOpacity: 0.35
        });
    }
    // go to the next one
    steps = steps + 1;
    // if you have not reached the end of question then show the next one
    if (steps < locations.length) {
        showQuestion();
    } else {
        // if you have reached the end of the quiz show the results and the end time then clear the time interval after that
        $("#question").text("Quiz finished");
        $("#result").text(points + " Correct! " + (locations.length - points) + " Incorrect." + "(" + startTime + ")");
        clearInterval(timer);
    }
}

// function for timer counter 
// it shows the seconds for each count
function seconds() {
    startTime = startTime + 1;
    $("#timer").text("Time: " + startTime + " Seconds");
}
// function it starts the counter
// it executes it second by second
function startTimer() {
    timer = setInterval(seconds, 1000);
}

