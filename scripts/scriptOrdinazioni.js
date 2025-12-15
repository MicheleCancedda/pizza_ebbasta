//Carico la pagine delle ordinazioni
document.addEventListener("DOMContentLoaded", function() {
    fetch('JSON/pizze.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Json non caricato correttamente! ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        const selezionePizze = document.getElementById('selezionePizze');
        // gestisco sia il caso in cui il JSON è un array ([{...}]) sia un oggetto ({...})
        const root = Array.isArray(data) && data.length ? data[0] : (data || {});
        const pizzeClassiche = root['pizze-classiche'];
        if(!pizzeClassiche) {
            console.error('La sezione "pizze-classiche" non è stata trovata nel file JSON.');
            return;
        }
        pizzeClassiche.pizze.forEach(pizza => {
            const option = document.createElement('option');
            option.value = pizza.nome;
            option.innerText = `${pizza.nome}  €${pizza.prezzo}`;
            selezionePizze.appendChild(option);
        });
        const pizzeSpeciali = root['pizze-speciali'];
        if(!pizzeSpeciali) {
            console.error('La sezione "pizze-speciali" non è stata trovata nel file JSON.');
            return;
        }
        pizzeSpeciali.pizze.forEach(pizza => {
            const option = document.createElement('option');
            option.value = pizza.nome;
            option.innerText = `${pizza.nome}  €${pizza.prezzo}`;
            selezionePizze.appendChild(option);
        });
        const pizzeGourmet = root['pizze-gourmet'];
        if(!pizzeGourmet) {
            console.error('La sezione "pizze-gourmet" non è stata trovata nel file JSON.');
            return;
        }
        pizzeGourmet.pizze.forEach(pizza => {
            const option = document.createElement('option');
            option.value = pizza.nome;
            option.innerText = `${pizza.nome}  €${pizza.prezzo}`;
            selezionePizze.appendChild(option);
        });

        //adesso preparo la selezione dei dolci
        const selezioneDolci = document.getElementById('selezioneDolci');
        const dolciBevande = root['dolci-bevande'];
        if(!dolciBevande) {
            console.error('La sezione "dolci" non è stata trovata nel file JSON.');
            return;
        }
        dolciBevande.dolce[0].dolci.forEach(dessert => {
            const option = document.createElement('option');
            option.value = dessert.nome;
            option.innerText = `${dessert.nome}  €${dessert.prezzo}`;
            selezioneDolci.appendChild(option);
        });

        //ora tocca alle bevande
        const selezioneBevande = document.getElementById('selezioneBevande');
        dolciBevande.bevanda[0].bevande.forEach(beverage => {
            for(i=0; i<beverage.elenco.length; i++) {
                const option = document.createElement('option');
                option.value = beverage.elenco[i].nome;
                option.innerText = `${beverage.elenco[i].nome}  €${beverage.elenco[i].prezzo}`;
                selezioneBevande.appendChild(option);
            }
        });

        // Gestione submit del form
        const form = document.getElementById('ordinazione');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Validazione semplice
                const pizza = selezionePizze.value;
                if (!pizza) {
                    alert('Seleziona una pizza!');
                    return;
                }
                
                alert('Ordine confermato!');
            });
        }
    })
    .catch(error => console.error('Errore nel caricamento del file json:', error));
    
});