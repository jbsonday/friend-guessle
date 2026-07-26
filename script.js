async function initializeGame() {


    const response =
        await fetch("data.json");


    Game.people =
        await response.json();



    Game.answer =
        Game.people[
            Math.floor(
                Math.random() *
                Game.people.length
            )
        ];



    if (CONFIG.developerMode) {

        console.log(
            "Developer answer:",
            Game.answer
        );

    }



    UI.initialize();

    Search.initialize();


}


initializeGame();