app.post("/bfhl", (req, res) => {
    try {
        const {data} = req.body;

        // --- User Details (from your code) ---
        const user_id = "Reshika_Srivastava_05042003";
        const email = "reshika.sri@vit.ac.in";
        const roll_number = "22BEC0651";

        // --- Data Processing Logic ---
        const odd_numbers = [];
        const even_numbers = []; // The missing line is added here
        const alphabets = [];
        const special_characters = [];
        let sum = 0;
        let alphabetical_chars = "";

        data.forEach((item) => {
            if (!isNaN(item)) {
                const num = parseInt(item);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(item);
                } else {
                    odd_numbers.push(item);
                }
            } else if (/^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase());
                alphabetical_chars += item;
            } else {
                special_characters.push(item);
            }
        });

        // Logic for the alternating caps string
        const reversed_alphabets = alphabetical_chars.split("").reverse().join("");
        let concat_string = "";
        for (let i = 0; i < reversed_alphabets.length; i++) {
            if (i % 2 === 0) {
                concat_string += reversed_alphabets[i].toUpperCase();
            } else {
                concat_string += reversed_alphabets[i].toLowerCase();
            }
        }

        // Construct the final response object
        const response = {
            is_success: true,
            user_id: user_id,
            email: email,
            roll_number: roll_number,
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: String(sum),
            concat_string: concat_string,
        };

        // Send the successful response
        res.status(200).json(response);
    } catch (error) {
        // Gracefully handle any errors
        res.status(500).json({is_success: false, error: error.message});
    }
});
