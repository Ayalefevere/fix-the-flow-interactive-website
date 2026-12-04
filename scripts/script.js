

// Dit is voor het openen van de navigatiemenu op mobile


// 1. Selecteer de button waarmee ik mijn navigatiemenu open
const button = document.querySelector('button')
    const nav = document.querySelector('nav')

// 2. Iemand klikt op de hamburger menu button
button.addEventListener('click', function() {

// 3. De class van mijn <nav> verandert zodat de navigatiemenu zichtbaar wordt
    document.querySelector('nav').classList.add('is-open')
})
        nav.classList.add('is-open')


// Dit is voor het sluiten van de navigatiemenu op mobile

const sluitbutton = document.querySelector('.sluit-button')
    // 1. Selecteer de button waarmee ik mijn navigatiemenu dicht doe

// 2. Iemand klikt op de sluiten button
    sluitButton.addEventListener('click', function() {

// 3. De class van mijn <nav> verandert zodat de navigatiemenu weer verborgen wordt
    document.querySelector('nav').classList.remove('is-open')
})
        nav.classList.remove('is-open')

