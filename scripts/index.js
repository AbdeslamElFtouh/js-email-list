// Riferimenti del DOM
const DOM = {
    email_list: document.getElementById('email-list'),
    update_button: document.getElementById('update_button')
};

// Tramite ciclo FOR generiamo 10 promesse da pushare nel relativo array (array_promise);
function genera_x_email() { //---> la funzione server solo per la gestione dell'evento 'click'
let array_promise = [];
for (let i = 0; i < 10; i++) {
    let single_promise = 
        fetch('https://flynn.boolean.careers/exercises/api/random/mail')
            .then((response) => {
                return response.json();
            }).then((json_data) => {
                return json_data.response;
            });
    array_promise.push(single_promise);
};

// Usiamo il metodo 'Promise.all' che prende un array di promesse e restituisce UNA singola 
// promessa che si risolverà solo quando TUTTE le Promise sono risolte.
// Se l'operazione va a buon fine restituirà un array con i risultati di tali promesse.
Promise.all(array_promise) 
    .then((array_risultato) => {
        let array_emails = '';
        // Andiamo a mettere i risultati delle promise nel nuovo array ('array_emails')
        for (let i = 0; i < array_risultato.length; i++) {
            array_emails += `<li><a href="">${array_risultato[i]}</a></li>`; 
        };
        DOM.email_list.innerHTML = array_emails;
    });
};

//=======
// MAIN:
//=======

update_button.addEventListener('click', genera_x_email);
genera_x_email();
