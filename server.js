const express= require('express');
const path= require('path');
const app= express();
const PORT= 3000;
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.get('/', (req, res)=> {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
let counting = {vowels: 0, consonants: 0, message: 'No text analyzed yet'};
app.post('/api/count', (req, res)=> {
    const {message}= req.body;
    const text= (message || '').toLowerCase();
    let vowels= 0;
    let consonants= 0;
    for (let character of text) {
        if ('aeiou'.includes(character)) vowels++;
        else if (character >= 'a' && character <= 'z') consonants++;
    }
    counting= {vowels, consonants, message: `${vowels} vowels and ${consonants} consonants`};
    res.json(counting);
});
app.get('/api/count', (req, res)=> {
    res.json(counting);
});
app.listen(PORT, ()=> {
    console.log(`Server running at http://localhost:${PORT}`);
});
