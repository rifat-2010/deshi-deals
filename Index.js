
function getElement(id){
    const element =  document.getElementById(id);
    return element;
}

document.getElementById('card-btn-01').addEventListener('click', function(){

let title = getElement('card-title-1').innerText;
let price = getElement('card-price-1').innerText;



let totalPrice =  getElement('total-price').innerText;
currentTotal = Number(price) + Number(totalPrice)

getElement('total-price').innerText = currentTotal.toFixed(2);

const cartContainer = getElement('cart-container');
const newCart = document.createElement('div');

newCart.innerHTML = 
`                    <div class="bg-red-400">
                        <div class="bg-gray-200 rounded-xl flex justify-between">
                            <img src="assets/kitchen-1.png" alt="kitchen-1" class="w-10">
                            <div class="">
                                <h2 class="font-bold">${title}</h2>
                                <h2 class="font-bold">${price}</h2>
                            </div>
                        </div>
                    </div>`

                    cartContainer.appendChild = (newCart)
                    console.log(newCart)
})


