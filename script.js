// Guarda os elementos usados para ler as seleções e iniciar a conversão.
const convertButton = document.querySelector(".convert-button")
// Moeda de origem: corresponde ao select "Converter de" no HTML.
const currencySelectFrom = document.querySelector(".select-converter")
// Moeda de destino: corresponde ao select "Converter para" no HTML.
const currencySelect = document.querySelector(".select-converter-to")

function convertValues() {
    // Lê o valor digitado e encontra os elementos que mostram os resultados.
    const inputCurrencyValue = Number(document.querySelector(".input-currency").value)
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // Valor da moeda de origem
    const currencyValueConverted = document.querySelector(".currency-value") // Valor da moeda convertida

    // Taxas: quantos reais valem uma unidade de cada moeda.
    const realToday = 1.0
    const dolarToday = 5.2
    const euroToday = 6.2
    const libraToday = 7.42
    const bitcoinToday = 267116.33
    // Converte primeiro para reais e depois para a moeda escolhida no segundo select.
    let valueInReal = inputCurrencyValue

    // Transforma o valor de origem em reais, usando a cotação correspondente.
    if(currencySelectFrom.value == "USD") {
        valueInReal = inputCurrencyValue * dolarToday
    }

    if(currencySelectFrom.value == "EUR") {
        valueInReal = inputCurrencyValue * euroToday
    }

    if(currencySelectFrom.value == "GBP") {
        valueInReal = inputCurrencyValue * libraToday
    }

    if(currencySelectFrom.value == "BTC") {
        valueInReal = inputCurrencyValue * bitcoinToday
    }

    // Exibe o valor digitado com a formatação da moeda de origem.
    if(currencySelectFrom.value == "BRL") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue)
    }

    if(currencySelectFrom.value == "USD") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue)
    }

    if(currencySelectFrom.value == "EUR") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue)
    }

    if(currencySelectFrom.value == "GBP") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue)
    }

    if(currencySelectFrom.value == "BTC") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue)
    }

    // Divide o valor em reais pela cotação de destino e formata o resultado.
    if(currencySelect.value == "BRL") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueInReal / realToday)
    }

    if(currencySelect.value == "USD") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueInReal / dolarToday)
    }

    if(currencySelect.value == "EUR") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueInReal / euroToday)
    }

    if(currencySelect.value == "GBP") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(valueInReal / libraToday)
    }

    if(currencySelect.value == "BTC") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(valueInReal / bitcoinToday)
    }
}

// Atualiza o nome e a imagem da moeda escolhida no segundo select.
function changeCurrency(){
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if(currencySelect.value == "BRL") {
        currencyName.innerHTML = "Real brasileiro"
        currencyImage.src = "./assets/Real 2.png"
    }

    if(currencySelect.value == "USD") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/Dólar 2.png"
    }

    if(currencySelect.value == "EUR") {
        currencyName.innerHTML = "Euro europeu"
        currencyImage.src = "./assets/Euro 2.png"
    }

    if(currencySelect.value == "GBP") {
        currencyName.innerHTML = "Libra britânica"
        currencyImage.src = "./assets/Libra 2.png"
    }

    if(currencySelect.value == "BTC") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/Bitcoin 2.png"
    }

    convertValues()
}

// Atualiza o nome e a imagem da moeda escolhida no primeiro select.
function changeCurrencyFrom() {
    const currencyName = document.querySelector("section .currency-box:first-child .currency")
    const currencyImage = document.querySelector("section .currency-box:first-child img")

    if(currencySelectFrom.value == "BRL") {
        currencyName.innerHTML = "Real brasileiro"
        currencyImage.src = "./assets/Real 2.png"
    }

    if(currencySelectFrom.value == "USD") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/Dólar 2.png"
    }

    if(currencySelectFrom.value == "EUR") {
        currencyName.innerHTML = "Euro europeu"
        currencyImage.src = "./assets/Euro 2.png"
    }

    if(currencySelectFrom.value == "GBP") {
        currencyName.innerHTML = "Libra britânica"
        currencyImage.src = "./assets/Libra 2.png"
    }

    if(currencySelectFrom.value == "BTC") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/Bitcoin 2.png"
    }

    convertValues()
}

// Atualiza a conversão quando uma moeda é selecionada ou o botão é clicado.
currencySelectFrom.addEventListener("change", changeCurrencyFrom)
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
