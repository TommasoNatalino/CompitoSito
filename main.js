function breaking() {
    alert("ULTIM'ORA: Gol decisivo al 95' in Champions League!");
}

function aggiorna() {
    const headlines = document.getElementById("headlines");
    headlines.innerHTML = "";

    const news = [
        "Mbappé show in Europa",
        "Inghilterra favorita per il Mondiale",
        "Italia, nuova generazione d’oro",
        "Record di gol stagionali"
    ];

    news.forEach(n => {
        let li = document.createElement("li");
        li.textContent = n;
        headlines.appendChild(li);
    });
}
