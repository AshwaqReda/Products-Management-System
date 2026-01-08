                    let nameOfPro = document.getElementById('pro_name');
                    let price = document.getElementById('price');
                    let count = document.getElementById('count');
                    let category = document.getElementById('category');
                    let submit = document.getElementById('submit'); // create

                    // welcome message
                        userName = prompt("Please Enter your name : ");
                        localStorage.setItem('User Name' , userName);
                        if(userName !== null)
                        {
                            document.getElementById('Welcome').innerHTML = 'Welcome , '+ userName;
                        }


                    // Our Offers
                        function UpdateClock()
                        {
                            let now = new Date();
                            let day = now.getDay(); // day = 5 => friday
                            let leftHours = 23-now.getHours();
                            let leftMin = 59 - now.getMinutes();
                            let leftsecon = 59 - now.getSeconds();
                            
                            leftHours = (leftHours < 10)? '0'+leftHours : leftHours;
                            leftMin = (leftMin < 10)? '0'+leftMin : leftMin;
                            leftsecon = (leftsecon < 10)? '0'+leftsecon : leftsecon;
                            
                            
                            if(day == 4)
                            {
                                document.getElementById('offer').innerHTML = 'Our Offers is continuing....';
                                document.getElementById('timer').innerHTML =  leftHours + ' : ' + leftMin+ ' : ' + leftsecon;
                            }
                            else
                            {
                                document.getElementById('offer').innerHTML = 'Our Offers is not available now , waiting us On Friday...';
                                document.getElementById('timer').style.display = 'none';
                            }
                    }
                    setInterval(UpdateClock , 1000);
                    UpdateClock();
                        
                    
                    let mood = 'create';
                    let temp ;

                    // create or add new product
                    let dataPro ;


                    if(localStorage.Product != null )
                    {
                        dataPro = JSON.parse(localStorage.Product)

                    }
                    else{
                        dataPro = [];
                    }

                    submit.onclick = e => {
                        // create object
                        let newPro = {
                            productName : nameOfPro.value,
                            price : price.value ,
                            count : count.value ,
                            category : category.value,

                        }
                        
                        // add object to array
                        if(mood === 'create')
                        {
                        if(nameOfPro.value == '' || price.value == '')
                        {
                            alert('please , fill all data...')
                        }
                        else
                        {
                            if(newPro.count > 1)
                            {
                                    for(let i = 0 ; i < newPro.count ; i++)
                                    {

                                    dataPro.push(newPro);
                                    }
                            }
                            else
                            {
                                    dataPro.push(newPro);

                            }

                            

                        }
                        
                        }
                        else
                        {
                            dataPro[temp] = newPro ;
                            mood = 'create';
                            submit.innerHTML = 'Create a Product';
                            count.style.display = 'block';
                        }
                    
                    
                        //  add array to local storage
                        try          // try catch
                        {
                            localStorage.setItem('Product' , JSON.stringify(dataPro));
                            clearData();
                            displayData();

                        }catch(error)
                        {
                            alert('Error happened during save process....');
                        }

                    
                        
                        
                    }

                    // clear inputs
                    function clearData()
                    {
                        nameOfPro.value = '';
                        price.value = '';
                        count.value = '';
                        category.value = '';

                    }

                    // display data 
                    function displayData()
                    {
                        let table = '';
                        for(let i = 0 ; i < dataPro.length ; i++)
                        {
                            table += 
                            `
                                            <tr>
                                        <td>${i}</td>
                                        <td>${dataPro[i].productName}</td>
                                        <td>${dataPro[i].price}</td>
                                        <td>${dataPro[i].category}</td>
                                        <td><button onclick="update(${i})" id="update">Update</button></td>
                                        <td><button onclick="deleteItem(${i})" id="delete">Delete</button></td>
                                        <td><button onclick="AddToCart(${i})">Add To Cart</button></td>
                                    </tr>
                            
                            
                            `;
                        }
                        document.getElementById('tbody').innerHTML = table;
                        let btnDeleteAll = document.getElementById('deleteAll');
                        if(dataPro.length > 0)
                        {
                            btnDeleteAll.innerHTML = 
                            `
                            <button onclick="DeleteAll()" id="delAll">delete All data(${dataPro.length})</button>
                            `
                        }
                        else{
                            btnDeleteAll.innerHTML = '';

                        }

                    }
                    displayData();



                    // delete specific item
                    function deleteItem(i)
                    {
                        if(confirm('Are You sure ?'))
                        {
                        // delete from array
                        dataPro.splice(i , 1);
                        // delete from local storage => add array to local storage after deletion process
                        localStorage.Product = JSON.stringify(dataPro);
                        displayData();

                        }
                        
                    }

                    // delete all data 
                    function DeleteAll(){
                        if(confirm('Warning!!! If you press Ok you will delete all data , Are you sure about this ?'))
                        {
                        // delete data from array
                        dataPro.splice(0);
                        // delete from local storage => add array to local storage after deletion process
                        localStorage.Product = JSON.stringify(dataPro);
                        displayData();

                        }
                    
                    }
                    // update
                    function update(i)
                    {
                        nameOfPro.value = dataPro[i].productName;
                        price.value = dataPro[i].price;
                    
                            count.style.display = 'none';
                            category.value = dataPro[i].category;
                            submit.innerHTML = 'Update';
                            mood = 'update';
                            temp = i ;
                            scroll({
                                top:0,
                                behavior:"smooth"
                            })
                    }

                    // add to cart => to Buy a product
                let cartStack = [];

            if (localStorage.Cart) {
                try {
                    cartStack = JSON.parse(localStorage.Cart);
                    if (!Array.isArray(cartStack)) {
                        cartStack = [];
                    }
                } catch {
                    cartStack = [];
                }
            }

            addDataToCart();

                    
                    function AddToCart(i)
                    {
                    
                        cartStack.push(dataPro[i]);
                        localStorage.setItem('Cart' , JSON.stringify(cartStack));
                        addDataToCart();
                        alert('Product is added successfully');

                    }
                    // add data to cart table
                    function addDataToCart(){
                        let tableCart = '';
                        for(let i = 0 ; i < cartStack.length ; i++)
                        {
                            tableCart += 
                            `
                                            <tr>
                                        <td>${i}</td>
                                        <td>${cartStack[i].productName}</td>
                                        <td>${cartStack[i].price}</td>
                                        <td>${cartStack[i].category}</td>
                                    
                                        <td><button onclick="Undo(${i})">Undo</button></td>
                                        <td><button onclick="AddToQueue(${i})">Confirm</button></td>
                                    </tr>
                            
                            
                            `;
                        }
                        document.getElementById('tbody_Buy').innerHTML = tableCart;

                    }

                    function Undo(i){
                        if(confirm('Remove this item from cart?'))
                    {
                    cartStack.splice(i, 1); // remove item
                    localStorage.setItem('Cart', JSON.stringify(cartStack)); // update storage
                    addDataToCart(); // re-render cart
                    }

                    }

                    function UndoLastDataAdded()
                    {
                        cartStack.pop();
                        localStorage.setItem('Cart', JSON.stringify(cartStack)); // update storage
                        addDataToCart(); // re-render cart

                    }


                    // search
                let searchMood = 'Product name';
                let search = document.getElementById('search');
                function getSearchMood(id)
                {
                
                    if(id == 'searchByName')
                    {
                        searchMood = 'Product name';
                        search.placeholder = 'Search By Product Name....';
                    }
                    else
                    {
                        searchMood = 'Product category';
                        search.placeholder = 'Search By Product category...';
                    }
                    search.focus();
                    search.value = '';
                    displayData();
                    
                }
                search.onkeyup = function()
                {
                    searchData(this.value);
                }

            function searchData(value)
                {
                    let table = '';
                    
                    if(searchMood == 'Product name')
                    {
                        for(let i = 0; i < dataPro.length ; i++)
                        {
                            if((dataPro[i].productName).toLowerCase().trim().includes(value.toLowerCase().trim()))
                            {
                                table += 
                                `
                                <tr>
                                    <td>${i}</td>
                                    <td>${dataPro[i].productName}</td>
                                    <td>${dataPro[i].price}</td>
                                    <td>${dataPro[i].category}</td>
                                    <td><button onclick="update(${i})" id="update">Update</button></td>
                                    <td><button onclick="deleteItem(${i})" id="delete">Delete</button></td>
                                    <td><button onclick="AddToCart(${i})">Add To Cart</button></td>
                                </tr>
                        
                        
                            `;

                            }
                            document.getElementById('tbody').innerHTML = table;
                        }
                    }
                    else{
                        for(let i = 0; i < dataPro.length ; i++)
                        {
                            if((dataPro[i].category).toLowerCase().trim().includes(value.toLowerCase().trim()))
                            {
                                table += 
                                `
                                <tr>
                                    <td>${i}</td>
                                    <td>${dataPro[i].productName}</td>
                                    <td>${dataPro[i].price}</td>
                                    <td>${dataPro[i].category}</td>
                                    <td><button onclick="update(${i})" id="update">Update</button></td>
                                    <td><button onclick="deleteItem(${i})" id="delete">Delete</button></td>
                                    <td><button onclick="AddToCart(${i})">Add To Cart</button></td>
                                    </tr>
                        
                        
                            `;

                            }
                            document.getElementById('tbody').innerHTML = table;
                        }
                    }
                

                }

                // Queue


            let Orderqueue ;


                    if (localStorage.getItem('Orderdetails') != null) {
                       Orderqueue = JSON.parse(localStorage.getItem('Orderdetails'));
                      } else {
                         Orderqueue = [];
                           }
                    displayQueue();



                    function AddToQueue(i)
                    {
                        
                         let user = prompt('please , Enter your Name to confirm your order: ');
                            if(user === null || user.trim() === "")
                            {
                                alert('Your name is required to confirm your order!!!');
                                return;
                            }
                        
                    
                        let order = {
                            user : user ,
                            productName : cartStack[i].productName,
                            date : new Date().toLocaleString(),

                        }
                        
                    
                        Orderqueue.push(order);
                        localStorage.setItem('Orderdetails' , JSON.stringify(Orderqueue));
                        displayQueue();
                        

                    }
                    function displayQueue()
                    {
                        
                        let tablequeue = '';
                        for(let i = 0 ; i < Orderqueue.length ; i++)
                        {
                           
                            tablequeue += 
                            `
                                    <tr>
                                        <td>${i}</td>
                                        <td>${Orderqueue[i].user}</td>
                                        <td>${Orderqueue[i].productName}</td>
                                        <td>${Orderqueue[i].date}</td>
                                    </tr>
                            
                            
                            `;
                        }
                        document.getElementById('tbody_queue').innerHTML = tablequeue;
                        
                    }

                    



