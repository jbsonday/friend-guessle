const Search = {


    initialize() {


        const input =
            document.getElementById("searchBox");


        input.addEventListener(
            "input",
            () => {

                this.showSuggestions(
                    input.value
                );

            }
        );


    },


    showSuggestions(value) {


        const box =
            document.getElementById("suggestions");


        box.innerHTML = "";


        if (!value.trim()) {

            return;

        }


        const matches =
            Game.people.filter(person =>

                person.name
                    .toLowerCase()
                    .includes(
                        value.toLowerCase()
                    )

            );



        matches.forEach(person => {


            const option =
                document.createElement("div");


            option.className =
                "suggestion";


            option.textContent =
                person.name;



            option.onclick = () => {


                Game.addGuess(person);


                box.innerHTML = "";

                document.getElementById("searchBox")
                    .value = "";


            };


            box.appendChild(option);


        });


    }


};