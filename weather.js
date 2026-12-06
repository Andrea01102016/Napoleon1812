// ==================================================
// NAPOLEON 1812 – INTENZIVNÍ ANIMOVANÉ POČASÍ
// ==================================================

(() => {

    let currentWeather = null;

    const random = (min, max) =>
        Math.random() * (max - min) + min;


    // ==================================================
    // VÍTR A NÁRAZY VĚTRU
    // ==================================================

    function createWind(layer, count, strong = false) {

        for (let i = 0; i < count; i++) {

            const wind = document.createElement("div");

            wind.className = "wind-streak";

            wind.style.top = random(0, 100) + "%";

            wind.style.width =
                random(80, strong ? 450 : 220) + "px";

            wind.style.opacity =
                random(0.1, strong ? 0.65 : 0.3);

            wind.style.animationDuration =
                random(
                    strong ? 0.7 : 2,
                    strong ? 2 : 5
                ) + "s";

            wind.style.animationDelay =
                -random(0, 5) + "s";

            layer.appendChild(wind);

        }

    }


    // ==================================================
    // SNĚŽENÍ A SNĚHOVÁ BOUŘE
    // ==================================================

    function createSnow(layer, count, strong = false) {

        for (let i = 0; i < count; i++) {

            const snow = document.createElement("div");

            snow.className = strong
                ? "intense-snow storm-snow"
                : "intense-snow";

            const size = random(1, strong ? 7 : 5);

            snow.style.width = size + "px";

            snow.style.height =
                (strong ? size * 0.65 : size) + "px";

            snow.style.left = random(-90, 110) + "%";

            snow.style.top = random(-40, 100) + "%";

            snow.style.opacity = random(0.3, 0.95);

            snow.style.animationDuration =
                random(
                    strong ? 0.8 : 4,
                    strong ? 2.8 : 9
                ) + "s";

            snow.style.animationDelay =
                -random(0, 10) + "s";

            layer.appendChild(snow);

        }

    }


    // ==================================================
    // PRACH A POPEL
    // ==================================================

    function createDust(layer, count, ash = false) {

        for (let i = 0; i < count; i++) {

            const dust = document.createElement("div");

            dust.className = "intense-dust";

            const size = random(2, 8);

            dust.style.width = size + "px";

            dust.style.height = size + "px";

            dust.style.top = random(0, 100) + "%";

            dust.style.opacity = random(0.2, 0.75);

            dust.style.background = ash
                ? "#d1c7b9"
                : "#c2a16f";

            dust.style.animationDuration =
                random(1.5, 5) + "s";

            dust.style.animationDelay =
                -random(0, 6) + "s";

            layer.appendChild(dust);

        }

    }


    // ==================================================
    // KOUŘ
    // ==================================================

    function createSmoke(layer, count) {

        for (let i = 0; i < count; i++) {

            const smoke = document.createElement("div");

            smoke.className = "intense-smoke";

            smoke.style.left = random(-10, 90) + "%";

            smoke.style.bottom = random(-20, 25) + "%";

            const size = random(140, 320);

            smoke.style.width = size + "px";

            smoke.style.height = size + "px";

            smoke.style.animationDuration =
                random(6, 14) + "s";

            smoke.style.animationDelay =
                -random(0, 14) + "s";

            layer.appendChild(smoke);

        }

    }


    // ==================================================
    // POHYBUJÍCÍ SE MLHA
    // ==================================================

    function createFog(layer, color, opacity) {

        const fog = document.createElement("div");

        fog.className = "intense-fog";

        fog.style.setProperty("--fog-color", color);

        fog.style.setProperty("--fog-opacity", opacity);

        layer.appendChild(fog);

    }


    // ==================================================
    // NÁRAZOVÁ VICHŘICE
    // ==================================================

    function createGust(layer) {

        const gust = document.createElement("div");

        gust.className = "storm-gust";

        layer.appendChild(gust);

    }


    // ==================================================
    // AUTOMATICKÉ NASTAVENÍ POČASÍ
    // ==================================================

    window.setCampaignWeather = function (weather) {

        const scene =
            document.getElementById("sceneWeather");

        const full =
            document.getElementById("weatherLayer");

        if (!scene || !full) return;

        if (
            currentWeather === weather &&
            scene.childElementCount > 0
        ) return;

        currentWeather = weather;

        scene.innerHTML = "";

        full.innerHTML = "";

        document.body.dataset.weather = weather;


        switch (weather) {

            // LETNÍ POČASÍ

            case "summer":

                createWind(scene, 5);

                createFog(scene, "#e5d5a5", 0.08);

                break;


            // PRACHOVÁ BOUŘE

            case "dust":

                createDust(scene, 65);

                createWind(scene, 14);

                createFog(scene, "#b49a70", 0.30);

                break;


            // KOUŘ A POPEL

            case "smoke":

                createSmoke(scene, 9);

                createDust(scene, 45, true);

                createWind(scene, 12);

                createFog(scene, "#4e4943", 0.20);

                break;


            // OCHLAZOVÁNÍ

            case "cold":

                createWind(scene, 16);

                createFog(scene, "#b8cbd8", 0.20);

                break;


            // SNĚŽENÍ

            case "snow":

                createSnow(scene, 85);

                createSnow(full, 30);

                createWind(scene, 16);

                createFog(scene, "#d5e4ef", 0.25);

                break;


            // SNĚHOVÁ BOUŘE A VICHŘICE

            case "blizzard":

                createSnow(scene, 150, true);

                createSnow(full, 65, true);

                createWind(scene, 26, true);

                createWind(full, 12, true);

                createFog(scene, "#edf5ff", 0.45);

                createGust(scene);

                break;

        }

    };

})();