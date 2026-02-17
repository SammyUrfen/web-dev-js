let addBtn = document.querySelector(".add-btn");
let removeBtn = document.querySelector('.remove-btn')
let modalCont = document.querySelector(".modal-cont");

let taskArea = document.querySelector(".textArea-cont");
let priorityColors = ["lightpink", "lightgreen", "lightblue", "black"];
let addBtnFlag = false;
let removeBtnFlag = false

let mainCont = document.querySelector('.main-cont')

let allPriorityColors = document.querySelectorAll('.priority-color')
// console.log(allPriorityColors)

let modalTaskColor = "lightpink";

let toolbox = document.querySelector('.toolbox-priority-cont')
toolbox.addEventListener('click' , function(e){
    let isPriority = e.target.classList.contains('color')
    let tasks = document.querySelectorAll('.ticket-cont');
    if (e.detail == 2) {
        tasks.forEach(function(task){
            task.style.display = 'flex'
        })
    } else if (e.detail == 1) {
        if(isPriority){
            let selectedPriority = e.target.classList[0]
            tasks.forEach(function(task){
                let ticketColor = task.querySelector('.ticket-color')
                if (ticketColor.style.backgroundColor == selectedPriority){
                    task.style.display = 'flex'
                }else{
                    task.style.display = 'none'
                }
            })
        }
    }
})

toolbox.addEventListener('dblclick' , function(e){
    let isPriority = e.target.classList.contains('color')
    if(isPriority){
        
    }
})

// Modal popup open and Close

addBtn.addEventListener("click", function () {
  addBtnFlag = !addBtnFlag;
  if (addBtnFlag) {
    modalCont.style.display = "flex";
  } else {
    // Hide The modal pop up
    modalCont.style.display = "none";
  }
});

// Ticket removal

removeBtn.addEventListener('click' , function(){
    removeBtnFlag = !removeBtnFlag
    
    if(removeBtnFlag){
        alert('Delete button Activated')
        removeBtn.style.color = 'red'
    }
    else{
        removeBtn.style.color = 'white'
    }
    
    
})

function handleRemoval(ticket){
    ticket.addEventListener('click' , function(){
        if(removeBtnFlag===true){
            ticket.remove()
        }
    })
}


function handleColorChange(ticketColor) {
    ticketColor.addEventListener("click", function () {
        let idx = priorityColors.indexOf(modalTaskColor);
        idx = (idx + 1) % priorityColors.length;
        modalTaskColor = priorityColors[idx];
        ticketColor.style.backgroundColor = modalTaskColor;
    });
}

function toggleicon(lockIcon){
    lockIcon.addEventListener('click' , function(){
        let isLocked = lockIcon.classList.contains('fa-lock')
        if(isLocked){
            lockIcon.classList.remove('fa-lock')
            lockIcon.classList.add('fa-unlock')
        }else{
            lockIcon.classList.remove('fa-unlock')
            lockIcon.classList.add('fa-lock')
        }
    })
}


// function to create the Ticket

function createTicket(taskColor , task, id) {
    const ticketCont = document.createElement("div");
    ticketCont.setAttribute("class", "ticket-cont");
    ticketCont.innerHTML = `
    <div class="ticket-color" style="background-color:${taskColor}"></div>
    <div class="ticket-id">${id}</div>
    <div class="task-area">${task}</div>
    <div class="ticket-lock">
    <i class="fa-solid fa-lock"></i>
    </div>
    `;
    
    mainCont.appendChild(ticketCont)
    handleRemoval(ticketCont)
    handleColorChange(ticketCont.querySelector('.ticket-color'));
    toggleicon(ticketCont.querySelector('i'))
}

// get data for the ticket on modal event

modalCont.addEventListener("keydown", function (e) {
  if (e.key == "Enter") {
    const task = taskArea.value;
    const id = shortid();
    // console.log(task, " -> ", id);

    //  create the task ticket
    createTicket(modalTaskColor, task , id)
    modalCont.style.display = 'none'
    addBtnFlag = false
    taskArea.value = ''
}
});

// Moving Active class to respective color and selecting it
allPriorityColors.forEach(function(colorElem){
    colorElem.addEventListener('click' , function(){
        allPriorityColors.forEach(function(priorityColor){
            priorityColor.classList.remove('active')
        })
        colorElem.classList.add('active')
        
        modalTaskColor = colorElem.classList[0] // lightgreen
        // console.log(modalTaskColor)
    })
    
    
})

