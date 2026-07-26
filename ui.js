const UI = {


    initialize() {

        document.getElementById("gameTitle")
            .textContent = CONFIG.title;


        this.updateGuessCounter();

        console.log("UI initialized");

    },


    updateGuessCounter() {


        document.getElementById("guessCounter")
            .textContent =
            `Guesses: ${Game.guesses.length} / ${CONFIG.guessLimit}`;


    },


    renderGuesses() {

    const container =
        document.getElementById("guessHistory");


    container.innerHTML = "";


    Game.guesses.forEach((guess, index) => {


        let card = `

            <div class="guess-card">

                <h3>
                    Guess #${index + 1}: ${guess.person.name}
                </h3>


                <div class="tile-container">

        `;


        CONFIG.attributes.forEach(attribute => {


            const result =
                guess.result[attribute.key];


            let statusClass = "";


            if (result.status === "exact") {
                statusClass = "exact";
            }

            else if (result.status === "different") {
                statusClass = "different";
            }

            else {
                statusClass = "direction";
            }



            let icon = "";


            if (result.status === "above") {
                icon = "⬆️";
            }

            if (result.status === "below") {
                icon = "⬇️";
            }



            card += `

                <div class="tile ${statusClass}">

                    <div class="tile-label">
                        ${attribute.label}
                    </div>


                    <div class="tile-value">
                        ${result.value}
                    </div>


                    <div class="tile-icon">
                        ${icon}
                    </div>

                </div>

            `;


        });



        card += `

                </div>

            </div>

        `;


        container.innerHTML += card;


    });


},


    showMessage(message) {


        document.getElementById("gameMessage")
            .textContent = message;


    }


};