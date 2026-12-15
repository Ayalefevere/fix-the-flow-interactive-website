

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



// Dit is voor het openen & sluiten van de filters voor de tekenmethodes op desktop

    // 1. Selecteer de button waarmee ik de filters open
    const filtersbutton = document.querySelector('.filterbuttondesktop')

    // 2. Iemand klikt op de filter button
    filtersbutton.addEventListener('click', function() {

    // 3. De class van mijn <filters> verandert zodat de navigatiemenu zichtbaar wordt
        const filters = document.querySelector('.filtersdesktop')

        filters.classList.toggle('filters-close')
        filtersbutton.classList.toggle('filters-close')
    })

