// ----------------------------  Varibales --------------------------------------------------------------
let total = document.getElementById('Total');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let taxes = document.getElementById('taxes');
let price = document.getElementById('price');
let count = document.getElementById('count');
let category = document.getElementById('category');
let create = document.getElementById('create');
let title = document.getElementById('title');
let arrow = document.getElementById('arrow');
let table = document.getElementById('table');
let tBody = document.getElementById('tBody');
let I = document.getElementById('I');
let deleteAll = document.getElementById('deleteAll');
let CRUDS = document.getElementById('CRUDS');
let mood = 'create';
let temp;

CRUDS.onclick = function() {
    location.reload();
}



// ---------------------------- -------------------- Scroll Arrow --------------------------------------------------------------


arrow.style.display = 'none';
window.onscroll = function() {

    if (scrollY > 100) arrow.style.display = 'flex';
    else arrow.style.display = 'none';

}
arrow.addEventListener('click', function() {
    scroll({ top: 0, behavior: 'smooth' });
});


// ---------------------------- -------------------- First Section Data --------------------------------------------------------------



price.onkeyup = function() {
    if (price.value == '') {
        total.style.background = 'rgb(211, 4, 4)';
        total.textContent = '';
    } else {
        total.style.background = 'green';
        total.textContent = (+price.value + +ads.value + +taxes.value - discount.value);
    }
}
ads.onkeyup = function() {
    if (price.value == '') return;
    total.textContent = (+price.value + +ads.value + +taxes.value - discount.value);
}
discount.onkeyup = function() {
    if (price.value == '') return;

    total.textContent = (+price.value + +ads.value + +taxes.value - discount.value);
}
taxes.onkeyup = function() {
    if (price.value == '') return;

    total.textContent = (+price.value + +ads.value + +taxes.value - discount.value);
}


// ---------------------------- -------------------- clear Inputs --------------------------------------------------------------

function clearInputs() {
    if (price.value == '' || title.value == '') return;
    ads.value = '';
    category.value = '';
    taxes.value = '';
    count.value = '';
    discount.value = '';
    price.value = '';
    title.value = '';
    total.style.background = 'rgb(255, 45, 45)';
    total.textContent = '';
}


// ---------------------------------------------------------- create --------------------------------------------------------------
let Data = [];
if (localStorage.getItem('Data') != null) {
    Data = JSON.parse(localStorage.getItem('Data'));

}



create.onclick = function CreateFun() {

    if (price.value == '' || title.value == '' || category.value == '' || count < 1 || count > 100) return;
    if (discount.value == '') discount.value = 0;
    if (taxes.value == '') taxes.value = 0;
    if (ads.value == '') ads.value = 0;
    if (mood === 'create') {

        let n = count.value || 1;
        let Item = {
            title: title.value,
            price: price.value,
            taxes: taxes.value,
            ads: ads.value,
            total: total.textContent,
            discount: discount.value,
            category: category.value,

        }
        for (let i = 0; i < n; i++) {
            let newItem = {
                title: title.value,
                price: price.value,
                taxes: taxes.value,
                ads: ads.value,
                total: total.textContent,
                discount: discount.value,
                category: category.value,
            };
            Data.push(newItem);
        }

    } else {
        Data[temp].title = title.value,
            Data[temp].price = price.value,
            Data[temp].taxes = taxes.value,
            Data[temp].ads = ads.value,
            Data[temp].total = total.textContent,
            Data[temp].discount = discount.value,
            Data[temp].category = category.value;

        count.classList.remove('hidden');
        create.innerText = 'Create';
        mood = 'create';

    }

    localStorage.setItem('Data', JSON.stringify(Data));
    clearInputs();
    show();

}

// ---------------------------------------------------------- Display Row --------------------------------------------------------------

function show() {
    if (Data.length == 0) {
        table.style.display = 'none';
        deleteAll.classList.add('hidden');
    } else {
        table.style.display = 'table';
        deleteAll.classList.remove('hidden');
        deleteAll.textContent = `Delete All (${Data.length})`;
    }
    let Table = '';
    for (let i = 0; i < Data.length; i++) {
        Table += `<tr>
                            <td>${i+1}</td>
                            <td>${Data[i].title}</td>
                            <td>${Data[i].price}</td>
                            <td>${Data[i].taxes}</td>
                            <td>${Data[i].ads}</td>
                            <td>${Data[i].discount}</td>
                            <td>${Data[i].total}</td>
                            <td>${Data[i].category}</td>
                            <td><button class="update" onclick="Update(${i})"><i id="I" class="fa-solid fa-file-pen"></i></button></td>
                            <td><button class="delete" onclick="deleteData(${i})" ><i class="fa-solid fa-circle-minus"></i></button></td>
                        </tr>`;
    }
    tBody.innerHTML = Table;
}

// ---------------------------------------------------------- Delete Function --------------------------------------------------------------


function deleteData(i) {
    Data.splice(i, 1);
    localStorage.setItem('Data', JSON.stringify(Data));
    show();
}

deleteAll.onclick = function() {

    Data.splice(0);
    localStorage.clear();
    show();

}

// ---------------------------------------------------------- Update Function --------------------------------------------------------------
function Update(i) {
    temp = i;
    scroll({ top: 0, behavior: 'smooth' });
    mood = 'update';
    count.classList.add('hidden');
    create.innerText = 'Update';


    title.value = Data[i].title,
        price.value = Data[i].price,
        taxes.value = Data[i].taxes,
        ads.value = Data[i].ads,
        total.textContent = Data[i].total,
        discount.value = Data[i].discount,
        category.value = Data[i].category;


}


// ---------------------------------------------------------- Search Function --------------------------------------------------------------

function Search(Mood, id) {
    let Target = document.getElementById('target').value;
    if (target == '') return;
    let Table = '';
    if (Mood === 'title') {

        for (let i = 0; i < Data.length; i += 1)
            if (Data[i].title.toLowerCase().includes(Target.toLowerCase()))
                Table += `<tr>
                            <td>${i+1}</td>
                            <td>${Data[i].title}</td>
                            <td>${Data[i].price}</td>
                            <td>${Data[i].taxes}</td>
                            <td>${Data[i].ads}</td>
                            <td>${Data[i].discount}</td>
                            <td>${Data[i].total}</td>
                            <td>${Data[i].category}</td>
                            <td><button class="update" onclick="Update(${i})"><i id="I" class="fa-solid fa-file-pen"></i></button></td>
                            <td><button class="delete" onclick="deleteData(${i})" ><i class="fa-solid fa-circle-minus"></i></button></td>
                        </tr>`;


    } else {
        for (let i = 0; i < Data.length; i += 1)
            if (Data[i].category.toLowerCase().includes(Target.toLowerCase()))
                Table += `<tr>
                            <td>${i}</td>
                            <td>${Data[i].title}</td>
                            <td>${Data[i].price}</td>
                            <td>${Data[i].taxes}</td>
                            <td>${Data[i].ads}</td>
                            <td>${Data[i].discount}</td>
                            <td>${Data[i].total}</td>
                            <td>${Data[i].category}</td>
                            <td><button class="update" onclick="Update(${i})"><i id="I" class="fa-solid fa-file-pen"></i></button></td>
                            <td><button class="delete" onclick="deleteData(${i})" ><i class="fa-solid fa-circle-minus"></i></button></td>
                        </tr>`;
    }

    tBody.innerHTML = Table;
}


show();