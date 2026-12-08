

// Dit is voor het openen van de navigatiemenu op mobile


    // 1. Selecteer de button waarmee ik mijn navigatiemenu open
    const nav = document.querySelector('nav')
    const hamburgerMenu = document.querySelector('.hamburger-button')

    // 2. Iemand klikt op de hamburger menu button
    button.addEventListener('click', function() {
    hamburgerMenu.addEventListener('click', function() {

    // 3. De class van mijn <nav> verandert zodat de navigatiemenu zichtbaar wordt
        nav.classList.add('is-open')
    })


// Dit is voor het sluiten van de navigatiemenu op mobile

    // 1. Selecteer de button waarmee ik mijn navigatiemenu dicht doe
    const sluitButton = document.querySelector('.sluit-button')

    // 2. Iemand klikt op de sluiten button
    sluitButton.addEventListener('click', function() {

    // 3. De class van mijn <nav> verandert zodat de navigatiemenu weer verborgen wordt
        nav.classList.remove('is-open')
    })

