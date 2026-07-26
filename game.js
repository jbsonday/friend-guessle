const Game = {

    people: [],

    answer: null,

    guesses: [],

    isOver: false,

    won: false,


    addGuess(person) {


        if (this.isOver) {
            return;
        }


        const alreadyGuessed =
            this.guesses.some(
                guess => guess.person.name === person.name
            );


        if (alreadyGuessed) {

            UI.showMessage("Already guessed!");

            return;

        }


        const result =
            Compare.evaluate(
                person,
                this.answer
            );


        this.guesses.push({

            person: person,

            result: result

        });


        UI.renderGuesses();

        UI.updateGuessCounter();


        this.checkStatus();

    },


    checkStatus() {


        const latest =
            this.guesses[
                this.guesses.length - 1
            ];


        if (latest.person.name === this.answer.name) {


            this.won = true;

            this.isOver = true;


            UI.showMessage(
                `🎉 Correct! Solved in ${this.guesses.length} guesses.`
            );


            return;

        }



        if (this.guesses.length >= CONFIG.guessLimit) {


            this.isOver = true;


            UI.showMessage(
                `Game Over. The answer was ${this.answer.name}.`
            );


        }


    }


};