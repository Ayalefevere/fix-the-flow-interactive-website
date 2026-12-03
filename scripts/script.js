

// Dit is voor het openen van de navigatiemenu op mobile


// 1. Selecteer de button waarmee ik mijn navigatiemenu open
const button = document.querySelector('button')

// 2. Iemand klikt op de hamburger menu button
button.addEventListener('click', function() {

// 3. De class van mijn <nav> verandert zodat de navigatiemenu zichtbaar wordt
    document.querySelector('nav').classList.add('is-open')
})


// Dit is voor het sluiten van de navigatiemenu op mobile

// 1. Selecteer de button waarmee ik mijn navigatiemenu dicht doe
const sluitbutton = document.querySelector('.sluit-button')

// 2. Iemand klikt op de sluiten button
sluitbutton.addEventListener('click', function() {

// 3. De class van mijn <nav> verandert zodat de navigatiemenu weer verborgen wordt
    document.querySelector('nav').classList.remove('is-open')
})



// Even checken of het werkt zoals de button
console.log()
