//find dark mode button inside the HTML
const darkButton = document.getElementById('dark-toggle');

//check if dark mode was saved previously, this is where the local storage comes in 
if (localStorage.getItem('darkMode') == 'on') {

    //apply the dark mode CSS Class
    document.body.classList.add('dark-mode');

    //change the button text
    darkButton.textContent = 'Light Mode';
}

//when the button is clicked 
darkButton.addEventListener('click', function() {


    //add or remove darkmode class
    document.body.classList.toggle('dark-mode');

    //checkl if dark mode is currently active
    if (document.body.classList.contains('dark-mode')) {

        localStorage.setItem('darkMode', 'on');

    //button now switches back to light mode
        darkButton.textContent = 'Light Mode';

    }else {

        localStorage.setItem('darkMode', 'off');

    //button now switches to dark mode
        darkButton.textContent = 'Dark Mode';

    }

});