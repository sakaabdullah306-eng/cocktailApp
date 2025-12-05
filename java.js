//selecting element
const input=document.getElementById('note');
const addBtn=document.querySelector('.submit');
const container=document.querySelector('#container');
const form=document.getElementById('form')

function addNote(e) {
    //prevent default behaviour
    e.preventDefault()
    console.log('helllo');
    
    const noteText=input.value
    //creating new elements
    const para=document.createElement('p');
    const span=document.createElement('span');
    const deleteBtn=document.createElement('button')

    //adding element content
    span.innerText=noteText;
    deleteBtn.innerHTML='Delete'
    //appending element
    para.appendChild(span);
    para.appendChild(deleteBtn);
    container.appendChild(para);

   form.reset()
    
   deleteBtn.addEventListener('click',function (e) {
    e.target.parentElement.remove()
   })
}
//adding event listener to button
addBtn.addEventListener('click',addNote);