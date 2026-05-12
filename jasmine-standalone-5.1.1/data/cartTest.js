import { addToCart,cart,loadFromStorage } from "../../data/cart.js";

describe('Test suite: add to cart', () =>{
    it('Add an existing product in cart', () => {
        spyOn(localStorage, "setItem");
        
        spyOn(localStorage, "getItem").and.callFake(() => {
          return JSON.stringify([{
            productID: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 2,
            deliveryOptionId: '1'
          }]);
        });
        console.log(localStorage.getItem("cart"));
        loadFromStorage();

         addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
         expect(cart.length).toEqual(1);
         expect(localStorage.setItem).toHaveBeenCalledTimes(1);
         expect(cart[0].productID).toEqual(
           "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
         );
         expect(cart[0].quantity).toEqual(3);
    });
    it('Add a new product in cart', () => {
        spyOn(localStorage, 'setItem');
        
        spyOn(localStorage, 'getItem').and.callFake(()=>{
            return JSON.stringify([]);
        });
        console.log(localStorage.getItem('cart'));
        loadFromStorage();

        addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productID).toEqual("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
        expect(cart[0].quantity).toEqual(1);
    
    });
});