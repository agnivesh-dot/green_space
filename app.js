// create map (Kerala view)

const map = L.map("map").setView([10.5, 76.3], 8);



// street map layer

const osmLayer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap contributors'
    }
).addTo(map);



// satellite layer

const satellite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
);



// park polygon style

const greenFill = {
    fillColor: '#4f27ae',
    fillOpacity: 0.5,
    color: '#010d06',
    weight: 2
};



// park layer

const parkLayer = L.geoJSON(null, {

    style: greenFill,

    onEachFeature: (feature, layer) => {

        if (feature.properties.name) {

            layer.bindPopup(
                "Park : " + feature.properties.name
            );

        }

    }

});



// load parks data

fetch("./parks.geojson")

.then(res => res.json())

.then(data => {

    parkLayer.addData(data);

    parkLayer.addTo(map);


    // update park count

    document.getElementById("parkCount").innerHTML =
        "Parks : " + data.features.length;

});





// tree layer

const treeLayer = L.layerGroup();

fetch("./trees.geojson")

.then(res => res.json())

.then(data => {

    data.features.forEach(feature => {

        const lat = feature.geometry.coordinates[1];

        const lng = feature.geometry.coordinates[0];


        // emoji tree marker

        L.marker([lat, lng], {

            icon: L.divIcon({

                html: "🌳",

                className: "",

                iconSize: [20, 20]

            })

        })

        .bindPopup("Tree Location")

        .addTo(treeLayer);

    });


    treeLayer.addTo(map);


    // update tree count

    document.getElementById("treeCount").innerHTML =
        "Trees : " + data.features.length;



    // layer control

    const baseMaps = {

        "Street Map": osmLayer,

        "Satellite": satellite

    };


    const overlays = {

        "Parks": parkLayer,

        "Trees": treeLayer

    };


    L.control.layers(baseMaps, overlays).addTo(map);

});






// show user current location

navigator.geolocation.getCurrentPosition(function(pos) {

    const lat = pos.coords.latitude;

    const lng = pos.coords.longitude;


    L.marker([lat, lng])

    .addTo(map)

    .bindPopup("Your Location");

});