document.addEventListener("DOMContentLoaded", () =>{
    let ipn = document.querySelector(".ipn")
    let add = document.querySelector(".add")
    let list = document.querySelector(".list")

    add.addEventListener("click", () =>{
        let li = document.createElement("li")
        span = document.createElement(`span`)
        span.classList.add(`spanText`)
        span.innerText = ipn.value 
        li.prepend(span)
        li.classList.add("list-group-item")

        let del = document.createElement("button")
        del.innerText = "delete"
        del.classList.add("btn", "btn-danger")
        del.addEventListener("click", ()=> {
             li.remove()
        })
        let edit = document.createElement("button")
        edit.innerText = "edit"
        edit.classList.add("btn", "btn-primary")
        edit.addEventListener("click", ()=>{
            li.innerHTML = ""
            let new_ipn = document.createElement("input")
            new_ipn.value = span.textContent
            let save = document.createElement("button")
            save.innerText = "save"
            save.classList.add("btn", "btn-primary")

            // save.addEventListener("click", ()=>{
            //  new_ipn.value = li.innerText.trim()
            //  new_ipn.value === "" ? li.innerText = ipn.value : li.innerText = new_ipn.value
            //  li.append(edit,del)
            // })
            save.addEventListener(`click`, (e) => {
                span.innerHTML = li.querySelector(`input`).value
                li.innerHTML=""
                li.append(span,edit,del)
            })
            li.append(new_ipn, save)
        })
        li.append(edit,del)
        list.prepend(li)
        ipn.value = ""
    })
})