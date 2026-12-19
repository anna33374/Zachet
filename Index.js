let Chanceller = [
    { title: 'Акварель', code: '12', category: "Краска", stock: true, description: "Краска разводимая водой" },
    { title: 'Гуашь', code: '57', category: "Краска", stock: true, description: "Густая краска" },
    { title: 'Цветные карандаши', code: '99', category: "Карандаши", stock: true, description: "12 ярких карандашей" },
    { title: 'Простые карандаши', code: '77', category: "Карандаши", stock: false, description: "Карандаши разной мягкости" },
    { title: 'Набор кисточек', code: '53', category: "Кисточки", stock: false, description: "Кисточки разных размеров" },

];

const categorySelect = document.getElementById('Category');
const freeCheckbox = document.getElementById('free');
const list = document.getElementById('List');
const showNamesBtn = document.getElementById('showNamesBtn');
const namesOutput = document.getElementById('namesOutput');
const searchInput = document.getElementById('Search');
const searchBtn = document.getElementById('InputSearchBtn');
const searchResult = document.getElementById('searchResult');

freeCheckbox.addEventListener('change', () => {
    CreateList();
});


function Filtered() {
    const categoryListV = categorySelect.value
    console.log(categoryListV)
    return Chanceller.filter((Chan) => {
        if (categoryListV == "Краска") {
            return Chan.category == "Краска"
        } else if (categoryListV == "Карандаши") {
            return Chan.category == "Карандаши"
        } else if (categoryListV == "Кисточки") {
            return Chan.category == "Кисточки"
        } else {
            return Chan
        }
    }).filter((Chan) => {
        if (freeCheckbox.checked) {
            return Chan.stock === true
        }
        else {
            return Chan
        }
    })
}

function CreateList() {
    list.innerHTML = ""

    Filtered().forEach((Fil) => {
        const item = document.createElement('li')
        if (Fil.stock) {
            item.textContent = `${Fil.title} ${Fil.code} ${Fil.category} В наличии`
        } else {
            item.textContent = `${Fil.title} ${Fil.code} ${Fil.category} Нет вналичии`
        }
        list.append(item)
    })
}

CreateList()

categorySelect.addEventListener('change', CreateList)


