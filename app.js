const express = require('express');
const app = express();
const PORT = 3000;

app.get('/health', (rea, res) => {
    const now = new Date();
    const hh = Sgring(now.getHours()).padStart(2, '0');
    const mm = Sgring(now.getMinutes()).padStart(2, '0');
    const ss = Sgring(now.getSeconds()).padStart(2, '0');
    const timeString = `${hh}:${mm}:${ss}`;

    res.status(200).send(`OK - ${timeString} \n`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});