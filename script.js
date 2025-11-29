let inventory = [];


function findProductIndex(productName) {

    let name = productName.toLowerCase();

    for (let i = 0; i < inventory.length ; i++) {

        if ( inventory[i].name === name ) {
            return i;
        }
    }

    return -1;
}


function addProduct(product) {

    let name = product.name.toLowerCase();
    let quantity = Number(product.quantity) || 0 ;

    let index = findProductIndex(name);

    if ( index === -1 ) {

        inventory.push( { name: name, quantity: quantity } );

        console.log( name + " added to inventory" );

    } else {

        inventory[index].quantity += quantity;

        console.log( name + " quantity updated" );
    }
}


function removeProduct(productName, quantity) {

    let name = productName.toLowerCase();
    let id = Number(quantity) || 0;

    let index  = findProductIndex(name);

    if ( index === -1 ) {
        console.log( name + " not found" );
        return;
    }

    let currentQty = inventory[index].quantity;

    if ( currentQty < id ) {
        console.log( "Not enough " + name + " available, remaining pieces: " + currentQty );
        return;
    }

    let newQty = currentQty - id;

    console.log( "Remaining " + name + " pieces: " + newQty );

    if ( newQty === 0 ) {
        inventory.splice( index, 1 );
    } else {
        inventory[index].quantity = newQty;
    }
}
