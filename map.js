// ==================================================
// NAPOLEON 1812 – GEOGRAFICKÁ MAPA
// ==================================================

(() => {

    const locations = {

        niemen: {
            name: "Němen – Kaunas",
            coordinates: [54.87, 23.94],
            date: "24. června 1812",
            description: "Překročení řeky Němen a začátek tažení do Ruska."
        },

        vilnius: {
            name: "Vilnius",
            coordinates: [54.6872, 25.2797],
            date: "Červen 1812",
            description: "Postup Napoleonovy armády na východ."
        },

        vitebsk: {
            name: "Vitebsk",
            coordinates: [55.1848, 30.2016],
            date: "Červenec 1812",
            description: "Pokračování vyčerpávajícího letního pochodu."
        },

        smolensk: {
            name: "Smolensk",
            coordinates: [54.7826, 32.0453],
            date: "Srpen 1812",
            description: "Boje o město a další ústup ruské armády."
        },

        borodino: {
            name: "Borodino",
            coordinates: [55.53, 35.82],
            date: "7. září 1812",
            description: "Rozsáhlá bitva mezi francouzskou a ruskou armádou."
        },

        moscow: {
            name: "Moskva",
            coordinates: [55.7558, 37.6173],
            date: "Září–říjen 1812",
            description: "Obsazení Moskvy a neúspěšné čekání na mír."
        },

        maloyaroslavets: {
            name: "Malojaroslavec",
            coordinates: [55.0146, 36.4719],
            date: "24. října 1812",
            description: "Neúspěšný pokus o návrat jižnější cestou."
        },

        smolensk_return: {
            name: "Smolensk – návrat",
            coordinates: [54.7826, 32.0453],
            date: "Listopad 1812",
            description: "Návrat oslabené armády přes Smolensk."
        },

        berezina: {
            name: "Berezina",
            coordinates: [54.32, 28.36],
            date: "26.–29. listopadu 1812",
            description: "Překonání řeky v oblasti Studenky."
        },

        vilnius_return: {
            name: "Vilnius – návrat",
            coordinates: [54.6872, 25.2797],
            date: "Prosinec 1812",
            description: "Závěrečná část ústupu."
        },

        niemen_return: {
            name: "Němen – návrat",
            coordinates: [54.87, 23.94],
            date: "Prosinec 1812",
            description: "Dokončení ruského tažení."
        }

    };


    // ==============================================
    // TRASA VÝPRAVY
    // ==============================================

    const advanceRoute = [

        "niemen",
        "vilnius",
        "vitebsk",
        "smolensk",
        "borodino",
        "moscow"

    ];

    const retreatRoute = [

        "moscow",
        "maloyaroslavets",
        "smolensk_return",
        "berezina",
        "vilnius_return",
        "niemen_return"

    ];

    const maps = {};


    // ==============================================
    // ODSTRANĚNÍ STARÉ MAPY
    // ==============================================

    function removeMap(containerId) {

        if (maps[containerId]) {

            maps[containerId].remove();

            delete maps[containerId];

        }

    }


    // ==============================================
    // VYKRESLENÍ MAPY
    // ==============================================

    window.renderCampaignMap = function (

        visitedLocations,

        containerId = "campaignMap"

    ) {

        const container =
            document.getElementById(containerId);

        if (!container) return;

        if (typeof L === "undefined") {

            container.textContent =
                "Mapový podklad se nepodařilo načíst. Hra může pokračovat.";

            return;

        }

        removeMap(containerId);

        container.innerHTML = "";

        const visited = new Set(visitedLocations);

        // Doplnění Vilniusu při závěrečném návratu.

        if (visited.has("niemen_return")) {

            visited.add("vilnius_return");

        }

        const map = L.map(containerId, {

            zoomControl: true,

            scrollWheelZoom: false,

            attributionControl: true,

            minZoom: 4,

            maxZoom: 12

        });

        maps[containerId] = map;


        // ==========================================
        // SKUTEČNÝ MAPOVÝ PODKLAD
        // ==========================================

        L.tileLayer(

            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

            {

                maxZoom: 19,

                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

            }

        ).addTo(map);


        // ==========================================
        // MODRÁ TRASA – POSTUP DO RUSKA
        // ==========================================

        const advancePoints = advanceRoute

            .filter(id => visited.has(id))

            .map(id => locations[id].coordinates);

        if (advancePoints.length > 1) {

            L.polyline(advancePoints, {

                color: "#174ba0",

weight: 7,

opacity: 1

            }).addTo(map);

        }


        // ==========================================
        // ČERVENÁ TRASA – ÚSTUP
        // ==========================================

        const retreatPoints = retreatRoute

            .filter(id => visited.has(id))

            .map(id => locations[id].coordinates);

        if (retreatPoints.length > 1) {

            L.polyline(retreatPoints, {

                color: "#b51e24",

weight: 7,

opacity: 1,

dashArray: "10, 7"

            }).addTo(map);

        }


        // ==========================================
        // NAVŠTÍVENÁ MÍSTA
        // ==========================================

        const allPoints = [];

        visited.forEach(id => {

            const location = locations[id];

            if (!location) return;

            allPoints.push(location.coordinates);

            const isRetreat =

                retreatRoute.includes(id)

                && id !== "moscow";

            const marker = L.circleMarker(

                location.coordinates,

                {

                    radius: 7,

                    color: "#ffffff",

                    weight: 2,

                    fillColor: isRetreat

                        ? "#a3372d"

                        : "#284e86",

                    fillOpacity: 1

                }

            ).addTo(map);

            marker.bindTooltip(

                location.name,

                {

                    permanent: true,

                    direction: "top",

                    offset: [0, -7],

                    className: "historical-map-label"

                }

            );

            marker.bindPopup(`

                <strong>${location.name}</strong>

                <br>

                ${location.date}

                <hr>

                ${location.description}

            `);

        });


        // ==========================================
        // AKTUÁLNÍ POLOHA JEDNOTKY
        // ==========================================

        const lastId =

            visitedLocations[visitedLocations.length - 1]

            || "niemen";

        const currentLocation =

            locations[lastId] || locations.niemen;

        const armyIcon = L.divIcon({

            className: "army-map-icon",

            html: `

                <div class="army-map-flag">

                    <span></span>

                    <span></span>

                    <span></span>

                </div>

            `,

            iconSize: [36, 27],

            iconAnchor: [18, 30]

        });

        L.marker(

            currentLocation.coordinates,

            {

                icon: armyIcon,

                zIndexOffset: 1000

            }

        ).addTo(map).bindPopup(

            "Aktuální poloha tvé jednotky"

        );


        // ==========================================
        // PŘIZPŮSOBENÍ POHLEDU
        // ==========================================

        if (allPoints.length > 1) {

            map.fitBounds(allPoints, {

                padding: [45, 45],

                maxZoom: 7

            });

        } else {

            map.setView(

                currentLocation.coordinates,

                7

            );

        }


        // ==========================================
        // LEGENDA
        // ==========================================

        const legend = L.control({

            position: "bottomleft"

        });

        legend.onAdd = function () {

            const div = L.DomUtil.create(

                "div",

                "historical-map-legend"

            );

            div.innerHTML = `

                <strong>Tažení roku 1812</strong>

                <div>

                    <i class="advance-line"></i>

                    Postup do Ruska

                </div>

                <div>

                    <i class="retreat-line"></i>

                    Ústup

                </div>

                <div>

                    🇫🇷 Tvá jednotka

                </div>

            `;

            return div;

        };

        legend.addTo(map);

        map.on("tileerror", () => {

            container.classList.add("map-tiles-error");

        });

        setTimeout(() => {

            map.invalidateSize();

        }, 200);

    };

})();