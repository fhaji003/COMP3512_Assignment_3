// helper function that sends the matches as json, or an error message if there are no matches
const sendResults = (resp, matches, errorMessage) => {
    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json({ error: errorMessage });
    }
};

module.exports = { sendResults };

