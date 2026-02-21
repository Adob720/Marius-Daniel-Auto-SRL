function openindex() {
    window.location.href = 'index.html';
}

function openContact() {
    window.location.href = 'Contact.html';
}

function openDotari() {
    window.location.href = 'Dotari.html';
}
function myMap() {
    var mapProp= {
      center:new google.maps.LatLng(51.508742,-0.120850),
      zoom:5,
    };
    var map = new google.maps.Map(document.getElementById("googleMap"),mapProp);
}