

// Dit is voor het openen van de navigatiemenu op mobile


    // 1. Selecteer de button waarmee ik mijn navigatiemenu open
    const hamburgerMenu = document.querySelector('.hamburger-button')
    const navMobile = document.querySelector('.navmobile')

    // 2. Iemand klikt op de hamburger menu button
    hamburgerMenu.addEventListener('click', function() {

    // 3. De class van mijn <nav> verandert zodat de navigatiemenu zichtbaar wordt
        navMobile.classList.add('is-open')
    })


// Dit is voor het sluiten van de navigatiemenu op mobile

    // 1. Selecteer de button waarmee ik mijn navigatiemenu dicht doe
    const sluitButton = document.querySelector('.sluit-button')

    // 2. Iemand klikt op de sluiten button
    sluitButton.addEventListener('click', function() {

    // 3. De class van mijn <nav> verandert zodat de navigatiemenu weer verborgen wordt
        navMobile.classList.remove('is-open')
    })

