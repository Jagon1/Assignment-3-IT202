function handleTextForm() {
    $('#analyzeMessage').on('click', function(e) {
        e.preventDefault();
        const text = $('#message').val().trim();
        if (!text) {
            $('#result').text('Please enter text');
            return;
        }
    fetch('/api/count', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: text})
    })
    .then(response=> {
        if (!response.ok) throw new Error('Error Response');
        return response.json();
    })
    .then(data=> {
        $('#result').text(data.message);
    })
    .catch(error=> {
        console.error('Error counting the letters:', error);
        $('#result').text('Error counting the letters');
    });
    window.httpService.countVowelsAndConsonants(text).subscribe({
            next: (data)=> {
                $('#result').text(data.message);
            },
            error: (err)=> {
                console.error('Error counting letters:', err);
                $('#result').text('Error counting letters');
            }
        });
});
}

function handleBmiForm() {
    $('#bmiButton').on('click', function(e) {
        e.preventDefault();
        let weight = parseFloat($('#weight').val());
        let feet = parseFloat($('#feet').val());
        let inches = parseFloat($('#inches').val());
        let totalInches = (feet * 12) + inches;
        let bmi = (weight / (totalInches * totalInches)) * 703;
        $('#bmiResult').text(bmi.toFixed(2));
    });
}
$(document).ready(function(){
    handleTextForm();
    handleBmiForm();
});