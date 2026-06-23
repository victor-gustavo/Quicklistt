const input = document.querySelector('#task-item')
const form = document.querySelector('form')
const messageRemoved = document.querySelector('.container-item-removed')

input.addEventListener('input', () =>{
    const regex = /\d+/g

    input.value = (input.value).replace(regex, "")
})

form.addEventListener('submit', (event) =>{
    event.preventDefault()

    if(!input.value == ""){
        creatBuyItem(input.value)
    }else(
        alert('Digite o nome de um item para adicionar a lista')
    )

    input.value = ""
    
})

function creatBuyItem(itemName){
        //acessa a ul de forma global
        var ul = document.querySelector('ul')

        //cria a li e adiciona dentro da <ul>
        let liItem = document.createElement('li')
        ul.appendChild(liItem)

        //cria a caixa com <input> e passa o atributo type=checked
        let radChecked = document.createElement('div')
        radChecked.classList.add('rad-checked')
        let inputChecked = document.createElement('input')
        inputChecked.setAttribute('type', 'checkbox')
        inputChecked.classList.add('box-checked')
        radChecked.append(inputChecked)

        //adiciona a caixa de checked dentro da <li>
        liItem.append(radChecked)

        //cria a caixa que vai exibir o nome item e passa o parametro "itemName" que terá argumento inserido no evento do form
        let itemNameContainer = document.createElement('div')
        itemNameContainer.classList.add('item-name-container')
        let spanItemName = document.createElement('span')
        spanItemName.textContent = itemName
        itemNameContainer.append(spanItemName)

        //adiciona a caixa de itemName na li
        liItem.append(itemNameContainer)

        //cria o botao para remover o item da lista
        let buttonRemoveItem = document.createElement('button') 
        buttonRemoveItem.setAttribute('type', 'submit')
        buttonRemoveItem.classList.add('remove-item')
        let imgRemove = document.createElement('img')
        imgRemove.setAttribute('src','assets/icons/icon delete.svg')
        buttonRemoveItem.append(imgRemove)

        //adiciona o botao de remover dentro da li
        liItem.append(buttonRemoveItem)


        inputChecked.addEventListener('click', () =>{
            if(inputChecked.checked){
                liItem.classList.toggle('purchased-item') 
            }else{
                liItem.classList.toggle('purchased-item') 
            }
        })

        buttonRemoveItem.addEventListener('click', () =>{
            liItem.remove()
            messageRemoved.classList.add('visible')
        })


        return liItem
}