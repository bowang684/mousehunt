// ==UserScript==
// @name         MouseHunt Auto Horn
// @version      1.0
// @description  Automatically sound the Hunter's Horn unless a King's Reward is present
// @match        https://www.mousehuntgame.com/*
// @grant        none
// ==/UserScript==


(function () {
    "use strict";


    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    function randomSeconds(min, max) {
        return (Math.floor(Math.random() * (max - min)) + min) * 1000;
    }


    function isKingsReward() {
        const msg = document.querySelector(
            ".huntersHornMessageView--puzzle .huntersHornMessageView__title"
        );
        const isKings = msg && msg.textContent.includes("King's Reward");
        if (isKings) {
            console.log("King's Reward detected, exiting.");
        }
        return isKings;
    }

    
    async function autoHorn() {
        if (isKingsReward()) {
            return;
        }

        while (true) {
            if (isKingsReward()) {
                return;
            }

            const ready = document.querySelector(".huntersHornView__timerState--type-ready");
            if (ready.offsetParent !== null) {
                break;
            }

            const timer = document.querySelector(".huntersHornView__countdown");
            const [min, sec] = timer.textContent.split(":").map(Number);
            const remaining = (min * 60 + sec) * 1000;
            const offset = randomSeconds(5, 30);
            console.log("Horn not ready. Sleeping", (remaining + offset) / 1000, "seconds");
            await sleep(remaining + offset);
        }

        const humanDelay = randomSeconds(1, 5);
        console.log("Horn ready — waiting", humanDelay / 1000, "seconds");
        await sleep(humanDelay);

        if (!isKingsReward()) {
            document.querySelector(".huntersHornView__horn")
                .dispatchEvent(new MouseEvent("click"));
        }
    }

    window.addEventListener("load", autoHorn);
})();
