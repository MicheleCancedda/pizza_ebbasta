/*Dopo che il documento è stato caricato completamente esegue la funzione */
document.addEventListener('DOMContentLoaded', () => {
    
    //Prima di eseguire il fetch, controllo se nel menu.html esiste l'elemento con id "pizzeClassiche"
    const elementoPizze = document.getElementById('pizzeClassiche');
    if (!elementoPizze) {
        console.error('Elemento con id "pizze" non trovato in menu.html');
        return; // esce dalla funzione se l'elemento non esiste
    }
    
    // carico il JSON
    fetch('JSON/pizze.json')
        .then(response => {
            // verifica esito della risposta HTTP
            if (!response.ok) throw new Error('Problemi con la risposta: ' + response.status);
            return response.json(); // restituisce una risposta convertita in un oggetto JS
        })
        //gestisco le pizze classiche
        .then(data => {
            // gestisco sia il caso in cui il JSON è un array ([{...}]) sia un oggetto ({...})
            const root = Array.isArray(data) && data.length ? data[0] : (data || {});

            // estraggo la sezione "pizze-classiche" dal JSON e lo inserisco in una variabile, poi verfico che esista
            const pizzeClassiche = root['pizze-classiche'];
            if (!pizzeClassiche) {
                console.error('Sezione "pizze-classiche" non trovata nel JSON');
                return;
            }

            // prendi intestazione
            const intestazione = pizzeClassiche.intestazione;
            const titolo = intestazione.titolo;
            const descrizione = intestazione.descrizione;

            // cerca il contenitore #pizze nel DOM
            const padre = document.getElementById('pizzeClassiche');
            if (!padre) {
                console.error('Elemento #pizze non trovato in menu.html');
                return;
            }

            // crea gli elementi dell'intestazione
            const divHeader = document.createElement('div');

            const h1 = document.createElement('h1');
            h1.innerText = titolo;

            const p = document.createElement('p');
            p.innerText = descrizione;

            divHeader.appendChild(h1);
            divHeader.appendChild(p);
            padre.appendChild(divHeader);

            //creo il div che conterrà le pizze
            const divPizze = document.getElementById('griglia-pizze-classiche');

            // ciclo per ogni pizza nella sezione "pizze-classiche"
            pizzeClassiche.pizze.forEach(pizza => {

                // creo gli elementi per ogni pizza
                const divPizza = document.createElement('div');
                const h2 = document.createElement('h2');
                h2.innerText = pizza.nome ;
                const prezzo = document.createElement('span');
                prezzo.innerText = '€ ' + pizza.prezzo; 
                const pDesc = document.createElement('p');
                pDesc.innerText = pizza.descrizione ;
                const ingredienti = document.createElement('ul');
                pizza.ingredienti.forEach(ingrediente => {
                    const li = document.createElement('li');
                    li.innerText = ingrediente;
                    ingredienti.appendChild(li);
                });

                //Infine li aggiungo al div padre divPizza
                divPizza.appendChild(h2);
                divPizza.appendChild(prezzo);
                divPizza.appendChild(pDesc);
                divPizza.appendChild(ingredienti);

                // aggiungo il div della pizza al contenitore principale
                divPizze.appendChild(divPizza);
                padre.appendChild(divPizze);
            });            
        })
        //gestisco le pizze speciali
        .then(
            data1 => {
                //sezione pizze speciali
                const elementoPizzeSpeciali = document.getElementById('pizzeSpeciali');
                if (!elementoPizzeSpeciali) {
                    console.error('Elemento con id "pizzeSpeciali" non trovato in menu.html');
                    return; // esce dalla funzione se l'elemento non esiste
                }
                // carico il JSON
                fetch('JSON/pizze.json')
                    .then(response => {
                        // verifica esito della risposta HTTP
                        if (!response.ok) throw new Error('Problemi con la risposta: ' + response.status);
                        return response.json(); // restituisce una risposta convertita in un oggetto JS
                    })
                    .then(data1 => {
                        // gestisco sia il caso in cui il JSON è un array ([{...}]) sia un oggetto ({...})
                        const root = Array.isArray(data1) && data1.length ? data1[0] : (data1 || {});

                        // estraggo la sezione "pizze-speciali" dal JSON e lo inserisco in una variabile, poi verfico che esista
                        const pizzeSpeciali = root['pizze-speciali'];
                        if (!pizzeSpeciali) {
                            console.error('Sezione "pizze-speciali" non trovata nel JSON');
                            return;
                        }

                        // prendi intestazione
                        const intestazione = pizzeSpeciali.intestazione;
                        const titolo = intestazione.titolo;
                        const descrizione = intestazione.descrizione;

                        // cerca il contenitore #pizze nel DOM
                        const padre_2 = document.getElementById('pizzeSpeciali');
                        if (!padre_2) {
                            console.error('Elemento #pizzeSpeciali non trovato in menu.html');
                            return;
                        }

                        // crea gli elementi dell'intestazione
                        const divHeaderSpeciali = document.createElement('div');

                        const h1 = document.createElement('h1');
                        h1.innerText = titolo;

                        const p = document.createElement('p');
                        p.innerText = descrizione;

                        divHeaderSpeciali.appendChild(h1);
                        divHeaderSpeciali.appendChild(p);
                        padre_2.appendChild(divHeaderSpeciali);

                        //creo il div che conterrà le pizze
                        const divPizzeSpeciali = document.getElementById('griglia-pizze-speciali');

                        // ciclo per ogni pizza nella sezione "pizze-classiche"
                        pizzeSpeciali.pizze.forEach(pizza => {

                            // creo gli elementi per ogni pizza
                            const divPizzaSpeciale = document.createElement('div');
                            const h2 = document.createElement('h2');
                            h2.innerText = pizza.nome ;
                            const prezzo = document.createElement('span');
                            prezzo.innerText = '€ ' + pizza.prezzo; 
                            const pDesc = document.createElement('p');
                            pDesc.innerText = pizza.descrizione ;
                            const ingredienti = document.createElement('ul');
                            pizza.ingredienti.forEach(ingrediente => {
                                const li = document.createElement('li');
                                li.innerText = ingrediente;
                                ingredienti.appendChild(li);
                            });

                            //Infine li aggiungo al div padre divPizza
                            divPizzaSpeciale.appendChild(h2);
                            divPizzaSpeciale.appendChild(prezzo);
                            divPizzaSpeciale.appendChild(pDesc);
                            divPizzaSpeciale.appendChild(ingredienti);

                            // aggiungo il div della pizza al contenitore principale
                            divPizzeSpeciali.appendChild(divPizzaSpeciale);
                            padre_2.appendChild(divPizzeSpeciali);
                        });
        })
        //gestisco le pizze gourmet
        .then(
            data2 => {
                //sezione pizze gourmet
                const elementoPizzeGourmet = document.getElementById('pizzeGourmet');
                if (!elementoPizzeGourmet) {
                    console.error('Elemento con id "pizzeGourmet" non trovato in menu.html');
                    return; // esce dalla funzione se l'elemento non esiste
                }
                // carico il JSON
                fetch('JSON/pizze.json')
                    .then(response => {
                        // verifica esito della risposta HTTP
                        if (!response.ok) throw new Error('Problemi con la risposta: ' + response.status);
                        return response.json(); // restituisce una risposta convertita in un oggetto JS
                    })
                    .then(data2 => {
                        // gestisco sia il caso in cui il JSON è un array ([{...}]) sia un oggetto ({...})
                        const root = Array.isArray(data2) && data2.length ? data2[0] : (data2 || {});

                        // estraggo la sezione "pizze-gourmet" dal JSON e lo inserisco in una variabile, poi verfico che esista
                        const pizzeGourmet = root['pizze-gourmet'];
                        if (!pizzeGourmet) {
                            console.error('Sezione "pizze-gourmet" non trovata nel JSON');
                            return;
                        }

                        // prendi intestazione
                        const intestazione = pizzeGourmet.intestazione;
                        const titolo = intestazione.titolo;
                        const descrizione = intestazione.descrizione;

                        // cerca il contenitore #pizzeGourmet nel DOM
                        const padre_3 = document.getElementById('pizzeGourmet');
                        if (!padre_3) {
                            console.error('Elemento #pizzeGourmet non trovato in menu.html');
                            return;
                        }
                        // crea gli elementi dell'intestazione
                        const divHeaderGourmet = document.createElement('div');

                        const h1 = document.createElement('h1');
                        h1.innerText = titolo;

                        const p = document.createElement('p');
                        p.innerText = descrizione;

                        divHeaderGourmet.appendChild(h1);
                        divHeaderGourmet.appendChild(p);
                        padre_3.appendChild(divHeaderGourmet);

                        //creo il div che conterrà le pizze
                        const divPizzeGourmet = document.getElementById('griglia-pizze-gourmet');

                        // ciclo per ogni pizza nella sezione "pizze-gourmet"
                        pizzeGourmet.pizze.forEach(pizza => {

                            // creo gli elementi per ogni pizza
                            const divPizzaGourmet = document.createElement('div');
                            const h2 = document.createElement('h2');
                            h2.innerText = pizza.nome ;
                            const prezzo = document.createElement('span');
                            prezzo.innerText = '€ ' + pizza.prezzo; 
                            const pDesc = document.createElement('p');
                            pDesc.innerText = pizza.descrizione ;
                            const ingredienti = document.createElement('ul');
                            pizza.ingredienti.forEach(ingrediente => {
                                const li = document.createElement('li');
                                li.innerText = ingrediente;
                                ingredienti.appendChild(li);
                            });

                            //Infine li aggiungo al div padre divPizza
                            divPizzaGourmet.appendChild(h2);
                            divPizzaGourmet.appendChild(prezzo);
                            divPizzaGourmet.appendChild(pDesc);
                            divPizzaGourmet.appendChild(ingredienti);

                            // aggiungo il div della pizza al contenitore principale
                            divPizzeGourmet.appendChild(divPizzaGourmet);
                            padre_3.appendChild(divPizzeGourmet);
                        });
                    })
            })
        //gestisco i dolci e le bevande
        .then(
            data3 => {
                //sezione dolci e bevande
                const elementoDolciBevande = document.getElementById('dolciBevande');
                if (!elementoDolciBevande) {
                    console.error('Elemento con id "dolciBevande" non trovato in menu.html');
                    return; // esce dalla funzione se l'elemento non esiste
                }
                // carico il JSON
                fetch('JSON/pizze.json')
                    .then(response => {
                        // verifica esito della risposta HTTP
                        if (!response.ok) throw new Error('Problemi con la risposta: ' + response.status);
                        return response.json(); // restituisce una risposta convertita in un oggetto JS
                    })
                    .then(data3 => {
                        // gestisco sia il caso in cui il JSON è un array ([{...}]) sia un oggetto ({...})
                        const root = Array.isArray(data3) && data3.length ? data3[0] : (data3 || {});

                        // estraggo la sezione "dolci-bevande" dal JSON e lo inserisco in una variabile, poi verfico che esista
                        const dolciBevande = root['dolci-bevande'];
                        if (!dolciBevande) {
                            console.error('Sezione "dolci-bevande" non trovata nel JSON');
                            return;
                        }

                        // cerca il contenitore #dolciBevande nel DOM
                        const padre_4 = document.getElementById('dolciBevande');
                        if (!padre_4) {
                            console.error('Elemento #dolciBevande non trovato in menu.html');
                            return;
                        }

                        //prendo prima l'intestazione generale
                        const intestazione = dolciBevande.intestazione;
                        const titolo = intestazione.titolo;
                        const descrizione = intestazione.descrizione;

                        // crea gli elementi dell'intestazione
                        const divHeaderDolciBevande = document.createElement('div');

                        const h1 = document.createElement('h1');
                        h1.innerText = titolo;

                        const p = document.createElement('p');
                        p.innerText = descrizione;

                        divHeaderDolciBevande.appendChild(h1);
                        divHeaderDolciBevande.appendChild(p);
                        padre_4.appendChild(divHeaderDolciBevande);

                        //ora creo l'intestazione per il dolce
                        const intestazioneDolci = dolciBevande.dolce[0].intestazione;
                        const titoloDolci = intestazioneDolci.titolo;
                        const descrizioneDolci = intestazioneDolci.descrizione;
                        const h2Dolci = document.createElement('h2');
                        const pDolci = document.createElement('p');
                        h2Dolci.innerText = titoloDolci;
                        pDolci.innerText = descrizioneDolci;

                        const divDolci = document.getElementById('griglia-dolci');
                        divDolci.appendChild(h2Dolci);
                        divDolci.appendChild(pDolci);
                        padre_4.appendChild(divDolci);

                        // ciclo per ogni dolce nella sezione "dolci"
                        dolciBevande.dolce[0].dolci.forEach(dolce => {

                            // creo gli elementi per ogni dolce
                            const divSingoloDolce = document.createElement('div');
                            const h3 = document.createElement('h3');
                            h3.innerText = dolce.nome ;
                            const prezzo = document.createElement('span');
                            prezzo.innerText = '€ ' + dolce.prezzo; 
                            const pDesc = document.createElement('p');
                            pDesc.innerText = dolce.descrizione ;

                            //Infine li aggiungo al div padre divSingoloDolce
                            divSingoloDolce.appendChild(h3);
                            divSingoloDolce.appendChild(prezzo);
                            divSingoloDolce.appendChild(pDesc);

                            // aggiungo il div del dolce al contenitore principale
                            divDolci.appendChild(divSingoloDolce);
                            padre_4.appendChild(divDolci);
                        });

                        //ora creo l'intestazione per le bevande
                        const intestazioneBevande = dolciBevande.bevanda[0].intestazione;
                        const titoloBevande = intestazioneBevande.titolo;
                        const descrizioneBevande = intestazioneBevande.descrizione;
                        const h2Bevande = document.createElement('h2');
                        const pBevande = document.createElement('p');
                        h2Bevande.innerText = titoloBevande;
                        pBevande.innerText = descrizioneBevande;

                        const divBevande = document.getElementById('griglia-dolci');
                        divBevande.appendChild(h2Bevande);
                        divBevande.appendChild(pBevande);
                        padre_4.appendChild(divBevande);

                        // ciclo per ogni bevanda nella sezione "bevande"
                        dolciBevande.bevanda[0].bevande.forEach(bevanda => {

                            // creo gli elementi per ogni bevanda
                            const divSingolaBevanda = document.createElement('div');
                            const h2 = document.createElement('h2');
                            h2.innerText = bevanda.nome ;
                            const pDesc = document.createElement('p');
                            pDesc.innerText = bevanda.descrizione ;
                            const listaScelte = document.createElement('ul');

                            for( i=0; i<bevanda.elenco.length; i++)
                                {
                                    const li = document.createElement('li');
                                    
                                    const nome = bevanda.elenco[i].nome;
                                    const h2 = document.createElement('h2').innerText = nome;

                                    const descrizione = bevanda.elenco[i].descrizione;
                                    const pDesc = document.createElement('p').innerText = descrizione;

                                    const prezzo = bevanda.elenco[i].prezzo;
                                    const spanPrezzo = document.createElement('span').innerText = ' ' + prezzo;

                                    li.innerText = h2 + ' ' + pDesc + ' ' + spanPrezzo;

                                    listaScelte.appendChild(li);
                            }
                            

                            
                            
                            //Infine li aggiungo al div padre divSingolaBevanda
                            divSingolaBevanda.appendChild(h2);
                            divSingolaBevanda.appendChild(pDesc);
                            divSingolaBevanda.appendChild(listaScelte);
                            
                            // aggiungo il div della bevanda al contenitore principale
                            divBevande.appendChild(divSingolaBevanda);
                            padre_4.appendChild(divBevande);
                        });
                    })
        })
        //gestione errori
        .catch(err => {
            console.error('Errore nel caricamento/parse del JSON:', err);
        });
    });

    // Adesso preparo il button per tornare all'inizio della pagina
    const buttonStarter = document.getElementById('starter');

    buttonStarter.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // scorri in modo fluido
        });
    });
});
// backtick con ctrl+shift+u+60
