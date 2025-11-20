class HttpService {
    constructor() {
        this.rxjs = window.rxjs;
    }
    post(url, data){
        const {from}= this.rxjs;
        return from(fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        }).then(response=> {
            if (!response.ok){
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        }));
    }
    get(url){
        const {from}= this.rxjs;
        return from(fetch(url,{
            method: 'GET',
            headers: {'Content-Type': 'application/json'}
        }).then(response=>{
            if (!response.ok){
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        }));
    }
    countVowelsAndConsonants(text){
        return this.post('/api/count', {message: text});
    }
}
window.httpService = new HttpService();