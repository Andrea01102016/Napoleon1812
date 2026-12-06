// ==================================================
// NAPOLEON 1812 – ANIMOVANÉ POČASÍ
// ==================================================

(() => {

    let currentWeather = null;

    const random = (min, max) =>
        Math.random() * (max - min) + min;


    // ==============================================
    // SNĚŽENÍ
    // ==============================================

    function createSnow(layer, count, strong = false) {

        for (let i = 0; i < count; i++) {

            const flake = document.createElement("div");

            flake.className = "snowflake";

            const size = random(1, strong ? 7 : 5);

            const duration = strong
                ? random(1.5, 4)
                : random(5, 12);

            flake.style.left = random(-30, 100) + "%";

            flake.style.width = size + "px";

            flake.style.height = size + "px";

            flake.style.opacity = random(0.2, 0.9);

            flake.style.animationDuration = duration + "s";

            flake.style.animationDelay =
                -random(0, duration) + "s";

            flake.style.setProperty(
                "--drift",
                random(
                    strong ? 180 : 20,
                    strong ? 650 : 100
                ) + "px"
            );

            layer.appendChild(flake);

        }

    }


    // ==============================================
    // PRACH A POPEL
    // ==============================================

    function createDust(layer, count, ash = false) {

        for (let i = 0; i < count; i++) {

            const dust = document.createElement("div");

            dust.className = "dust-particle";

            const size = random(2, 6);

            dust.style.left = random(-20, 20) + "%";

            dust.style.top = random(5, 100) + "%";

            dust.style.width = size + "px";

            dust.style.height = size + "px";

            dust.style.opacity = random(0.1, 0.5);

            dust.style.animationDuration =
                random(4, 12) + "s";

            dust.style.animationDelay =
                -random(0, 12) + "s";

            if (ash) {

                dust.style.background = "#b5b2ab";

            }

            layer.appendChild(dust);

        }

    }


    // ==============================================
    // KOUŘ
    // ==============================================

    function createSmoke(layer, count) {

        for (let i = 0; i < count; i++) {

            const smoke = document.createElement("div");

            smoke.className = "smoke-cloud";

            smoke.style.left = random(0, 90) + "%";

            smoke.style.bottom = random(-15, 25) + "%";

            smoke.style.width = random(120, 280) + "px";

            smoke.style.height = random(120, 280) + "px";

            smoke.style.animationDuration =
                random(8, 18) + "s";

            smoke.style.animationDelay =
                -random(0, 18) + "s";

            layer.appendChild(smoke);

        }

    }


    // ==============================================
    // MLHA A OPAR
    // ==============================================

    function createFog(layer, opacity, color) {

        const fog = document.createElement("div");

        fog.className = "fog-layer";

        fog.style.opacity = opacity;

        fog.style.background = `

            radial-gradient(
                ellipse at center,
                ${color},
                transparent 80%
            )

        `;

        layer.appendChild(fog);

    }


    // ==============================================
    // NASTAVENÍ POČASÍ PODLE KAPITOLY
    // ==============================================

    window.setCampaignWeather = function (weather) {

        const sceneLayer =
            document.getElementById("sceneWeather");

        const fullLayer =
            document.getElementById("weatherLayer");

        if (!sceneLayer || !fullLayer) return;

        if (
            currentWeather === weather &&
            sceneLayer.childElementCount > 0
        ) return;

        currentWeather = weather;

        sceneLayer.innerHTML = "";

        fullLayer.innerHTML = "";

        document.body.dataset.weather = weather;

        switch (weather) {


            // LÉTO

            case "summer":

                createFog(
                    sceneLayer,
                    0.25,
                    "#e7d4a0"
                );

                break;


            // PRACH A VÍTR

            case "dust":

                createDust(sceneLayer, 35);

                createFog(
                    sceneLayer,
                    0.45,
                    "#b8a382"
                );

                break;


            // KOUŘ A POPEL

            case "smoke":

                createSmoke(sceneLayer, 7);

                createDust(sceneLayer, 25, true);

                createFog(
                    sceneLayer,
                    0.35,
                    "#77736d"
                );

                break;


            // OCHLAZOVÁNÍ

            case "cold":

                createFog(
                    sceneLayer,
                    0.5,
                    "#b4c3ce"
                );

                break;


            // SNĚŽENÍ

            case "snow":

                createSnow(sceneLayer, 55);

                createSnow(fullLayer, 20);

                createFog(
                    sceneLayer,
                    0.35,
                    "#cbd8e0"
                );

                break;


            // CHUMELENICE

            case "blizzard":

                createSnow(sceneLayer, 100, true);

                createSnow(fullLayer, 45, true);

                createFog(
                    sceneLayer,
                    0.8,
                    "#e3eaf0"
                );

                break;

        }

    };

})();