const Compare = {

    evaluate(guess, answer) {

        const results = {};

        CONFIG.attributes.forEach(attribute => {

            const key = attribute.key;

            const guessValue = guess[key];
            const answerValue = answer[key];


            if (attribute.type === "exact") {

                results[key] = {

                    value: guessValue,

                    status:
                        guessValue === answerValue
                        ? "exact"
                        : "different"

                };

            }


            if (attribute.type === "number") {

                let status;


                if (guessValue === answerValue) {

                    status = "exact";

                }

                else if (guessValue < answerValue) {

                    status = "above";

                }

                else {

                    status = "below";

                }


                results[key] = {

                    value: guessValue,

                    status: status

                };

            }

        });


        return results;

    }

};