//find the search box in the HTML
const search = document.getElementById('product-search')

//FIND CATEGORY DROP DOWN
const categoryFilter = document.getElementById('filter-category')

//Find the clear button
const clearBtn = document.getElementById('product-clear')

//find every product in the card grid
const cards = document.querySelectorAll('#product-grid .card')

//Only runs product filter
if (search && categoryFilter && clearBtn){

    function filterProducts() {

        //get whatever the user types and puts it in lowercase 
        const searchText = search.value.toLowerCase()

        //the value of the category the user has chosen from the dropdown 
        const selectedCategory = categoryFilter.value

        cards.forEach(card=>{
            //check searchbox for what user types into it

        const productName = card.querySelector('h3').textContent.toLowerCase()
        
        const nameMatches = productName.includes(searchText)

        //check data category value on the product card

        const categoryMatches = selectedCategory == "" || card.dataset.category == selectedCategory

        if(nameMatches && categoryMatches){
            card.style.display = "block"
        }
        else{
            card.style.display = "none"
        }

        });
    }


    search.addEventListener('input', filterProducts)
    categoryFilter.addEventListener('change', filterProducts)
    clearBtn.addEventListener('click', () =>{
        search.value=""
        categoryFilter.value=""
        filterProducts()
    })
}

//News/Events Filter

const newsSearch = document.getElementById('news-search');
const newsCategory = document.getElementById('news-category');
const newsClear = document.getElementById('news-clear');

const newsCards = document.querySelectorAll('#news-grid .news-card');

const noNewsMessage = document.getElementById('no-news-message');

//This will make sure it only runs on a page with these restrictions
if (newsSearch && newsCategory && newsClear) {

    function filterNews() {

        const searchText = newsSearch.value.toLowerCase();

        const selectedCategory = newsCategory.value;

        newsCards .forEach(card =>{

            const cardText = card.textContent.toLowerCase();

            const searchMatches = cardText.includes(searchText);

            const categoryMatches = selectedCategory == "" || card.dataset.category == selectedCategory;

            if (searchMatches && categoryMatches) {
                card.style.display = "block";
            }else {
                card.style.display ="none";
            }
        });
    }

    newsSearch.addEventListener('input', filterNews);
    newsCategory.addEventListener('change', filterNews);
    newsClear.addEventListener('click', () =>{
        newsSearch.value="";
        newsCategory.value="";

    });
}