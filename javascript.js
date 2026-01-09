const convertbutton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// função de converter valores(real para outras moedas)

function convertValues() {
    const imputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert") // valor real
    const currencyValueConverted = document.querySelector(".currency-value") // outras modedas
    // moedas 
    const dolarToday = 5.2
    const euroToday = 6.2
    const LibrasToday = 7.3
    const bitcoinToday = 117000

    if (currencySelect.value === "Dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(imputCurrencyValue / dolarToday)// valor convertido
    }
    if (currencySelect.value === "Euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(imputCurrencyValue / euroToday)// valor convertido
    }
    if (currencySelect.value === "Libras") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(imputCurrencyValue / LibrasToday * 0.86)// valor convertido
    }
    if (currencySelect.value === "Bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(imputCurrencyValue / bitcoinToday)// valor convertido
    }
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {

        style: "currency",
        currency: "BRL"
    }).format(imputCurrencyValue) // valor real
}
// select  função de mudar moeda(img e nome)
function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")


    if (currencySelect.value === "Dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./assets/dolar.png"
    }
    if (currencySelect.value === "Euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/euro.png"

    }
    if (currencySelect.value === "Libras") {
        currencyName.innerHTML = "Libras"
        currencyImg.src = "./assets/libras.png"

    }
    if (currencySelect.value === "Bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"

    }
    convertValues() // para atualizar o valor convertido ao mudar a moeda

    //const currencyName = document.getElementById("currency-name")
    //const currencyImg = document.querySelector(".currency-img")
}


currencySelect.addEventListener("change", changeCurrency) // evento de mudar moeda
convertbutton.addEventListener("click", convertValues) // evento de converter valores
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//const reverterSelect = document.querySelector(".retorno-button")

//function revertermoedas() {
//const value = currencySelect1.value

//currencySelect1.value = currencySelect2.value

//currencySelect2.value = value
//}
//reverterSelect.addEventListener("click" , revertermoedas)
