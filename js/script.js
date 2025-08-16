let wrapper = document.querySelector(".wrapper")
let menubtn = document.querySelector(".menu-btn")
let backbtn = document.querySelector(".back-btn")
let checkmark = document.querySelector(".check-mark")
let task = document.querySelector(".task")
let check = document.querySelector(".check")
let line = document.querySelector(".line")
let addtaskbtn = document.querySelector(".add-task-btn")
let addtask = document.querySelector(".add-task")
let cancel = document.querySelector(".cancel")
let catagorypersonal = document.querySelector(".catagory-personal")
let catagoriespersonal = document.querySelector(".catagories.personaltask")
let catagorieswork = document.querySelector(".catagories.worktask")
let catagoriesshop = document.querySelector(".catagories.shopping")
let catagoriescode = document.querySelector(".catagories.coding")
let catagorieshealth = document.querySelector(".catagories.health")
let catagorieseducation = document.querySelector(".catagories.education")
let catagoriesother = document.querySelector(".catagories.other")
let catagorywork = document.querySelector(".catagory-work")
let taskinput = document.querySelector(".task-input")
let adbtn = document.querySelector(".add-btn")
let catagoriesdetails = document.querySelector(".catagories-details")
let ptasktotal = document.querySelector(".p-tasktotal")
let wtasktotal = document.querySelector(".wtasktotal")
let stasktotal = document.querySelector(".stasktotal")
let ctasktotal = document.querySelector(".ctasktotal")
let htasktotal = document.querySelector(".htasktotal")
let etasktotal = document.querySelector(".etasktotal")
let otasktotal = document.querySelector(".otasktotal")
let codebtnE1 = document.querySelector(".code-btn")
let healthbtnE1 = document.querySelector(".health-btn")
let catagoryshopping = document.querySelector(".catagory-shopping")
let catagorycoding = document.querySelector(".catagory-coding")
let catagoryhealth = document.querySelector(".catagory-health")
let educationbtnE1 = document.querySelector(".education-btn")
let error = document.querySelector(".error")
let totaltasksp = document.querySelector(".totaltask-p")
let otherbtnE1 = document.querySelector(".other-btn")
let done = document.querySelector(".done")
menubtn.addEventListener("click", togglescreen)
backbtn.addEventListener("click", togglescreen)
let personalbtnEl = document.querySelector(".personal-btn")
let workbtnEl = document.querySelector(".work-btn")
let shopbtnEl = document.querySelector(".shop-btn")
let catagoryeducation = document.querySelector(".catagory-education")
let catagoryother = document.querySelector(".catagory-other")
let taskdsection = document.querySelector(".task-d-section")
let taskbackbtn = taskdsection.querySelector(".back-btn")
let personalTaskDetail = document.querySelector(".personal-task-d");
let workTaskDetail = document.querySelector(".work-task-d");
let shopTaskDetail = document.querySelector(".shop-task-d");
let codeTaskDetail = document.querySelector(".code-task-d");
let healthTaskDetail = document.querySelector(".health-task-d");
let educationTaskDetail = document.querySelector(".education-task-d");
let otherTaskDetail = document.querySelector(".other-task-d");
let appDetails = document.querySelector(".app-details");
let optionBtn = document.querySelector(".option")
let detailBtn = document.querySelector(".dtls-btn")
let notext = document.querySelector(".no-text");
let box = document.querySelector(".box");
let notextp = document.querySelector(".no-text-p");
personalTasksRendered = false;
workTasksRendered = false;
healthTasksRendered = false;
educationTasksRendered = false;
otherTasksRendered = false;
codeTasksRendered = false;
shopTasksRendered = false;

let isEducation = false
let isOther = false
let isHealth = false
let isPersonal = false;
let isWork = false;
let isShop = false;
let isCode = false;
let editIndex = null;
let editCategory = null;




taskbackbtn.addEventListener("click", function () {
  wrapper.classList.remove("show-task-details")
  taskdsection.classList.add("hide-task-details")
  personalTaskDetail.style.display = "none";
  { !personalTasksRendered }
})

function saveTasks() {
  localStorage.setItem("personalTasks", JSON.stringify(personalarr));
  localStorage.setItem("workTasks", JSON.stringify(workarr));
  localStorage.setItem("shopTasks", JSON.stringify(shoparr));
  localStorage.setItem("codeTasks", JSON.stringify(codearr));
  localStorage.setItem("healthTasks", JSON.stringify(healtharr));
  localStorage.setItem("educatTasks", JSON.stringify(educationarr));
  localStorage.setItem("otherTasks", JSON.stringify(otherarr));
  localStorage.setItem("totalTasks", JSON.stringify(totaltaskarr));
}



function togglescreen() {
  wrapper.classList.toggle("show-catagory")
}
cancel.addEventListener("click", function () {
  addtask.classList.add("cancel-task")
  addtask.classList.remove("add-show-task")
  adbtn.innerHTML = "Add"
  taskinput.value = ""
  personalbtnEl.classList.remove("disabled");
  workbtnEl.classList.remove("disabled");
  shopbtnEl.classList.remove("disabled");
  healthbtnE1.classList.remove("disabled");
  codebtnE1.classList.remove("disabled");
  educationbtnE1.classList.remove("disabled");
  otherbtnE1.classList.remove("disabled");
})
addtaskbtn.addEventListener("click", function () {
  addtask.classList.add("add-show-task")
  addtask.classList.remove("cancel-task")
  adbtn.innerHTML = "Add"
  taskinput.value = ""
})


optionBtn.addEventListener("click", function () {
  toggleappDetails();
})
detailBtn.addEventListener("click", function () {
  box.style.visibility = "visible";
})

toggleappDetails = () => {
  appDetails.style.visibility = appDetails.style.visibility === "visible" ? "hidden" : "visible";
}


totaltaskarr = []
personalarr = []
workarr = []
shoparr = []
codearr = []
healtharr = []
educationarr = []
otherarr = []



catagorieswork.addEventListener("click", function () {
  wrapper.classList.remove("show-catagory");
  taskdsection.classList.remove("hide-task-details");
  wrapper.classList.add("show-task-details");
  workTaskDetail.style.display = "block"
  personalTaskDetail.style.display = "none"
  shopTaskDetail.style.display = "none";
  if (!workTasksRendered) {
    renderWorkTaskDetails();
    workTasksRendered = true;
  }
  saveTasks()
  totaltasklload()


});

catagoriesshop.addEventListener("click", function () {
  wrapper.classList.remove("show-catagory");
  taskdsection.classList.remove("hide-task-details");
  wrapper.classList.add("show-task-details");
  shopTaskDetail.style.display = "block";
  personalTaskDetail.style.display = "none";
  workTaskDetail.style.display = "none";
  if (!shopTasksRendered) {
    renderShopTaskDetails();
    shopTasksRendered = true;
  }
  saveTasks();
  totaltasklload();

});

catagoriespersonal.addEventListener("click", function () {
  wrapper.classList.remove("show-catagory");
  taskdsection.classList.remove("hide-task-details");
  wrapper.classList.add("show-task-details");
  personalTaskDetail.style.display = "block";
  workTaskDetail.style.display = "none"
  shopTaskDetail.style.display = "none";
  if (!personalTasksRendered) {
    renderPersonalTaskDetails();
    personalTasksRendered = true;
  }
  saveTasks()
  totaltasklload()


});

function renderPersonalTaskDetails() {
  let personalsection = personalTaskDetail.querySelector(".catagory-personal")
  personalsection.innerHTML = "";
  ptasktotal.innerHTML = `${personalarr.length} tasks`
  totaltasklload()
  personalarr.map((item, index) => {
    personalsection.innerHTML += `
      <div class="tasks-screen personal">
        <div class="task personal">
          <div class="task-details">
            <label class="task-label personal">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="personal-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  if (personalarr.length === 0) {
    notextp.innerHTML = "No personal tasks available";
    notextp.style.opacity = "0.5";
    notextp.style.visibility = "visible";
  } else if (personalarr.length > 0) {
    notextp.style.opacity = "0";
    notextp.style.visibility = "hidden";
  }
  let ptotaltasksc = personalTaskDetail.querySelector(".p-tasktotal")
  ptotaltasksc.innerHTML = `${personalarr.length} tasks`
  let deletebtn = personalTaskDetail.querySelectorAll(".delete");
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((itemp, index) => {
    itemp.addEventListener("click", function () {
      let taskToRemove = personalarr[index];
      personalarr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }

      personaltask();
      totaltasklload();
      saveTasks();
      renderPersonalTaskDetails();
    });
  });

  let editbtn = personalTaskDetail.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = personalarr[index];
      addtask.classList.add("add-show-task");
      addtask.classList.remove("cancel-task");
      adbtn.innerHTML = "Update";
      editIndex = index;
      editCategory = "personal";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");


    })
  })

  let checkbtn = catagorypersonal.querySelectorAll(".check-mark")
  let convertcheckbtn = Array.from(checkbtn)
  convertcheckbtn.map((checki, index) => {
    checki.addEventListener("click", function () {

    })
  })



}



function renderWorkTaskDetails() {
  let Worksection = workTaskDetail.querySelector(".catagory-work");
  Worksection.innerHTML = "";
  let wtasktotal = workTaskDetail.querySelector(".worktasktotal")
  wtasktotal.innerHTML = `${workarr.length} tasks`
  totaltasklload()
  workarr.map((item, index) => {
    Worksection.innerHTML += `
      <div class="tasks-screen work">
        <div class="task work">
          <div class="task-details">
            <label class="task-label work">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="work-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  let wnop = workTaskDetail.querySelector(".no-text-p")
  if (workarr.length === 0) {
    wnop.innerHTML = "No work tasks available";
    wnop.style.opacity = "0.5";
    wnop.style.visibility = "visible";
  } else if (workarr.length > 0) {
    wnop.style.opacity = "0";
    wnop.style.visibility = "hidden";
  }

  let deletebtn = workTaskDetail.querySelectorAll(".delete");
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((itemp, index) => {
    itemp.addEventListener("click", function () {
      let taskToRemove = workarr[index];
      workarr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }

      worktask();
      totaltasklload();
      saveTasks();
      renderWorkTaskDetails();
    });
  });

  let editbtn = workTaskDetail.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = workarr[index];
      addtask.classList.add("add-show-task");
      addtask.classList.remove("cancel-task");
      adbtn.innerHTML = "Update";
      editIndex = index;
      editCategory = "work";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");


    })
  })

  let checkbtn = catagorypersonal.querySelectorAll(".check-mark")
  let convertcheckbtn = Array.from(checkbtn)
  convertcheckbtn.map((checki, index) => {
    checki.addEventListener("click", function () {

    })
  })



}

function renderShopTaskDetails() {
  let Shopsection = shopTaskDetail.querySelector(".catagory-shopping");
  Shopsection.innerHTML = "";
  let stasktotal = shopTaskDetail.querySelector(".shoptasktotal")
  stasktotal.innerHTML = `${shoparr.length} tasks`
  totaltasklload()
  shoparr.map((item, index) => {
    Shopsection.innerHTML += `
      <div class="tasks-screen shop">
        <div class="task shop">
          <div class="task-details">
            <label class="task-label work">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="work-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  let snop = shopTaskDetail.querySelector(".no-text-p")
  if (shoparr.length === 0) {
    snop.innerHTML = "No shop tasks available";
    snop.style.opacity = "0.5";
    snop.style.visibility = "visible";
  } else if (shoparr.length > 0) {
    snop.style.opacity = "0";
    snop.style.visibility = "hidden";
  }

  let deletebtn = shopTaskDetail.querySelectorAll(".delete");
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((itemp, index) => {
    itemp.addEventListener("click", function () {
      let taskToRemove = shoparr[index];
      shoparr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }

      shoptask();
      totaltasklload();
      saveTasks();
      renderShopTaskDetails();
    });
  });

  let editbtn = shopTaskDetail.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = shoparr[index];
      addtask.classList.add("add-show-task");
      addtask.classList.remove("cancel-task");
      adbtn.innerHTML = "Update";
      editIndex = index;
      editCategory = "shop";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");


    })
  })

  let checkbtn = catagorypersonal.querySelectorAll(".check-mark")
  let convertcheckbtn = Array.from(checkbtn)
  convertcheckbtn.map((checki, index) => {
    checki.addEventListener("click", function () {

    })
  })



}




function totaltasklload() {
  totaltasksp.innerHTML = `Today you have ${totaltaskarr.length} tasks`

}

personalbtnEl.addEventListener("click", function () {
  isPersonal = true;
  isWork = false;
  isShop = false;
  isCode = false
  isHealth = false;
  isEducation = false
  isOther = false

  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})

workbtnEl.addEventListener("click", function () {
  isWork = true;
  isPersonal = false;
  isShop = false;
  isCode = false
  isHealth = false;
  isEducation = false
  isOther = false
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})

shopbtnEl.addEventListener("click", function () {
  isShop = true;
  isWork = false;
  isPersonal = false;
  isCode = false
  isHealth = false;
  isEducation = false
  isOther = false
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})
codebtnE1.addEventListener("click", function () {
  isCode = true;
  isWork = false;
  isPersonal = false;
  isShop = false;
  isHealth = false;
  isEducation = false
  isOther = false
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})


healthbtnE1.addEventListener("click", function () {
  isCode = false;
  isWork = false;
  isPersonal = false;
  isShop = false;
  isHealth = true
  isEducation = false
  isOther = false
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})

educationbtnE1.addEventListener("click", function () {
  isCode = false;
  isWork = false;
  isPersonal = false;
  isShop = false;
  isHealth = false
  isEducation = true;
  isOther = false
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})

otherbtnE1.addEventListener("click", function () {
  isCode = false;
  isWork = false;
  isPersonal = false;
  isShop = false;
  isHealth = false
  isEducation = false;
  isOther = true;
  if (taskinput.value.trim() === "") {
    error.style.opacity = "1";
  } else if (taskinput.value) {
    error.style.opacity = "0";
  }
})






adbtn.addEventListener("click", function () {
  let value = taskinput.value.trim();
  totaltasklload()

  console.log(totaltaskarr.length);
  if (value === "") {
    error.style.opacity = "1";
    return;
  } else if (value) {
    error.style.opacity = "0";
  }
  personalbtnEl.classList.remove("disabled");
  workbtnEl.classList.remove("disabled");
  shopbtnEl.classList.remove("disabled");
  healthbtnE1.classList.remove("disabled");
  codebtnE1.classList.remove("disabled");
  educationbtnE1.classList.remove("disabled");
  otherbtnE1.classList.remove("disabled");

  if (adbtn.innerHTML === "Update") {
    if (editCategory === "personal") {
      personalarr[editIndex] = value;
      personaltask();
      renderPersonalTaskDetails();
      saveTasks();
    } else if (editCategory === "work") {
      workarr[editIndex] = value;
      worktask();
      renderWorkTaskDetails()
      saveTasks()

    } else if (editCategory === "shop") {
      shoparr[editIndex] = value;
      shoptask();
      renderShopTaskDetails()
      saveTasks()


    } else if (editCategory === "code") {
      codearr[editIndex] = value;
      codetask();
      renderCodeTaskDetails();
      saveTasks()

    } else if (editCategory === "health") {
      healtharr[editIndex] = value;
      healthtask();
      renderHealthTaskDetails();
      saveTasks();
    }
    else if (editCategory === "education") {
      educationarr[editIndex] = value;
      educationtask();
      renderEducationTaskDetails();
      saveTasks();
    }
    else if (editCategory === "other") {
      otherarr[editIndex] = value;
      othertask();
      renderOtherTaskDetails();
      saveTasks();
    }

    adbtn.innerHTML = "Add";
    taskinput.value = "";


    editIndex = null;
    editCategory = null;
    return;
  }

  if (isPersonal) {
    totaltaskarr.push(value);
    personalarr.push(value);
    personaltask();
    renderPersonalTaskDetails();
    saveTasks()
  }
  if (isWork) {
    workarr.push(value);
    totaltaskarr.push(value);
    worktask();
    renderWorkTaskDetails();
    saveTasks()
  }
  if (isShop) {
    shoparr.push(value);
    totaltaskarr.push(value);
    shoptask();
    renderShopTaskDetails();
    saveTasks()
  }
  if (isCode) {
    codearr.push(value);
    totaltaskarr.push(value);
    codetask();
    renderCodeTaskDetails();
    saveTasks()
  }

  if (isHealth) {
    healtharr.push(value);
    totaltaskarr.push(value);
    healthtask();
    renderHealthTaskDetails();
    saveTasks();
  }

  if (isEducation) {
    educationarr.push(value);
    totaltaskarr.push(value);

    educationtask();
    renderEducationTaskDetails();
    saveTasks();
  }
  if (isOther) {
    otherarr.push(value);
    totaltaskarr.push(value);
    othertask();
    renderOtherTaskDetails();
    saveTasks();
  }


  taskinput.value = "";
  addtask.classList.remove("add-show-task")
  addtask.classList.add("cancel-task");
});


function worktask() {
  catagorywork.innerHTML = "";
  wtasktotal.innerHTML = `${workarr.length} tasks`
  totaltasklload()
  workarr.map((item, index) => {
    catagorywork.innerHTML += `
        <div class="tasks-screen work">
        <div class="task work">
          <div class="task-details">
            <label class="task-label work">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="personal-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let deletebtn = catagorywork.querySelectorAll(".delete");

  let convertDeleteBtn = Array.from(deletebtn);
  let wtotaltasksc = catagoriesdetails.querySelector(".w-tasktotal")

  wtotaltasksc.innerHTML = `${workarr.length} tasks`
  convertDeleteBtn.map((item, index) => {
    item.addEventListener("click", function () {
      let taskToRemove = workarr[index];
      workarr.splice(index, 1);

      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }

      worktask();
      totaltasklload();
      saveTasks();

    });
  });
  let editbtn = catagorywork.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = workarr[index]
      addtask.classList.add("add-show-task")
      addtask.classList.remove("cancel-task")
      adbtn.innerHTML = "Update"
      editIndex = index;
      editCategory = "work";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");
    })
  })

}


function personaltask() {
  catagorypersonal.innerHTML = "";
  ptasktotal.innerHTML = `${personalarr.length} tasks`
  totaltasklload()
  personalarr.map((item, index) => {
    catagorypersonal.innerHTML += `
      <div class="tasks-screen personal">
        <div class="task personal">
          <div class="task-details">
            <label class="task-label personal">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="personal-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let ptotaltasksc = catagoriesdetails.querySelector(".p-tasktotal")
  ptotaltasksc.innerHTML = `${personalarr.length} tasks`
  let deletebtn = catagorypersonal.querySelectorAll(".delete");
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((itemp, index) => {
    itemp.addEventListener("click", function () {
      let taskToRemove = personalarr[index];
      personalarr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }

      personaltask();
      totaltasklload();
      saveTasks();
      renderPersonalTaskDetails();
    });
  });

  let editbtn = catagorypersonal.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = personalarr[index];
      addtask.classList.add("add-show-task");
      addtask.classList.remove("cancel-task");
      adbtn.innerHTML = "Update";
      editIndex = index;
      editCategory = "personal";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");


    })
  })

  let checkbtn = catagorypersonal.querySelectorAll(".check-mark")
  let convertcheckbtn = Array.from(checkbtn)
  convertcheckbtn.map((checki, index) => {
    checki.addEventListener("click", function () {

    })
  })


}
function healthtask() {
  catagoryhealth.innerHTML = "";
  htasktotal.innerHTML = `${healtharr.length} tasks`
  totaltasklload()
  healtharr.map((item, index) => {
    catagoryhealth.innerHTML += `
      <div class="tasks-screen health">
        <div class="task health">
          <div class="task-details">
            <label class="task-label health">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="health-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });



  let deletebtn = catagoryhealth.querySelectorAll(".delete");
  let htotaltasksc = catagoriesdetails.querySelector(".htasktotal")
  htotaltasksc.innerHTML = `${healtharr.length} tasks`
  let convertDeleteBtn = Array.from(deletebtn);
  convertDeleteBtn.map((itemp, index) => {
    itemp.addEventListener("click", function () {
      let taskToRemove = healtharr[index];
      healtharr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }
      healthtask();
      totaltasklload();
      saveTasks();
    });
  })

  let editbtn = catagoryhealth.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = healtharr[index];
      addtask.classList.add("add-show-task");
      addtask.classList.remove("cancel-task");
      adbtn.innerHTML = "Update";
      editIndex = index;
      editCategory = "health";
      saveTasks()
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");

    })
  })




}


function shoptask() {
  catagoryshopping.innerHTML = "";
  stasktotal.innerHTML = `${shoparr.length} tasks`
  totaltasklload()
  shoparr.map((item, index) => {
    catagoryshopping.innerHTML += `
      <div class="tasks-screen shop">
        <div class="task shop">
          <div class="task-details">
            <label class="task-label shop">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="shop-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let deletebtn = catagoryshopping.querySelectorAll(".delete");
  let stasktotalsc = catagoriesdetails.querySelector(".stasktotal")
  stasktotalsc.innerHTML = `${shoparr.length} tasks`
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((item, index) => {
    item.addEventListener("click", function () {
      let taskToRemove = shoparr[index];
      shoparr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }
      shoptask();
      totaltasklload();
      saveTasks();
      renderShopTaskDetails();
    });
  });

  let editbtn = catagoryshopping.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = shoparr[index]
      addtask.classList.add("add-show-task")
      addtask.classList.remove("cancel-task")
      adbtn.innerHTML = "Update"
      editIndex = index;
      editCategory = "shop";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");
    })
  })

}


function codetask() {
  catagorycoding.innerHTML = "";
  ctasktotal.innerHTML = `${codearr.length} tasks`
  totaltasklload()
  codearr.map((item, index) => {
    catagorycoding.innerHTML += `
      <div class="tasks-screen code">
        <div class="task code">
          <div class="task-details">
            <label class="task-label code">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="code-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let deletebtn = catagorycoding.querySelectorAll(".delete");
  let ctotaltasksc = catagoriesdetails.querySelector(".ctasktotal")
  ctotaltasksc.innerHTML = `${codearr.length} tasks`
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((item, index) => {
    item.addEventListener("click", function () {
      let taskToRemove = codearr[index];
      codearr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }
      codetask();
      totaltasklload();
      saveTasks();
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");
    });
  });

  let editbtn = catagorycoding.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = codearr[index]
      addtask.classList.add("add-show-task")
      addtask.classList.remove("cancel-task")
      adbtn.innerHTML = "Update"
      editIndex = index;
      editCategory = "code";
    })
  })

}

function educationtask() {
  catagoryeducation.innerHTML = "";
  etasktotal.innerHTML = `${educationarr.length} tasks`
  totaltasklload()
  educationarr.map((item, index) => {
    catagoryeducation.innerHTML += `
      <div class="tasks-screen edu">
        <div class="task educt">
          <div class="task-details">
            <label class="task-label educt">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="e-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let deletebtn = catagoryeducation.querySelectorAll(".delete");
  let etotaltasksc = catagoriesdetails.querySelector(".etasktotal")
  etotaltasksc.innerHTML = `${educationarr.length} tasks`
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((item, index) => {
    item.addEventListener("click", function () {
      let taskToRemove = educationarr[index];
      educationarr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }
      educationtask();
      totaltasklload();
      saveTasks();
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");
    });
  });

  let editbtn = catagoryeducation.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = educationarr[index]
      addtask.classList.add("add-show-task")
      addtask.classList.remove("cancel-task")
      adbtn.innerHTML = "Update"
      editIndex = index;
      editCategory = "education";
    })
  })

}
function othertask() {
  catagoryother.innerHTML = "";
  otasktotal.innerHTML = `${otherarr.length} tasks`
  totaltasklload()
  otherarr.map((item, index) => {
    catagoryother.innerHTML += `
      <div class="tasks-screen oth">
        <div class="task oth">
          <div class="task-details">
            <label class="task-label oth">
              <input type="checkbox" class ="check-input">
              <span class="check-mark">
                <img class="check" src="./images/check-mark.png" alt="">
              </span>
              <div class="line"></div>
              <p class="o-p">${item}</p>
            </label>
            <div class="icons">
              <div class="delete">
                <i class="fa-solid fa-trash-can icon"></i>
              </div>
            <div class= "edit">
              <i class="fa-solid fa-pen-to-square icon"></i></div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  let deletebtn = catagoryother.querySelectorAll(".delete");
  let ototaltasksc = catagoriesdetails.querySelector(".otasktotal")
  ototaltasksc.innerHTML = `${otherarr.length} tasks`
  let convertDeleteBtn = Array.from(deletebtn);

  convertDeleteBtn.map((item, index) => {
    item.addEventListener("click", function () {
      let taskToRemove = otherarr[index];
      otherarr.splice(index, 1);
      let totalIndex = totaltaskarr.indexOf(taskToRemove);
      if (totalIndex !== -1) {
        totaltaskarr.splice(totalIndex, 1);
      }
      othertask();
      totaltasklload();
      saveTasks();
    });
  });

  let editbtn = catagoryother.querySelectorAll(".edit")
  let convertEditBtn = Array.from(editbtn)
  convertEditBtn.map((itemE, index) => {
    itemE.addEventListener("click", function () {
      taskinput.value = otherarr[index]
      addtask.classList.add("add-show-task")
      addtask.classList.remove("cancel-task")
      adbtn.innerHTML = "Update"
      editIndex = index;
      editCategory = "other";
      personalbtnEl.classList.add("disabled");
      workbtnEl.classList.add("disabled");
      shopbtnEl.classList.add("disabled");
      healthbtnE1.classList.add("disabled");
      codebtnE1.classList.add("disabled");
      educationbtnE1.classList.add("disabled");
      otherbtnE1.classList.add("disabled");
    })
  })

}





function loadTasks() {
  personalarr = JSON.parse(localStorage.getItem("personalTasks")) || [];
  workarr = JSON.parse(localStorage.getItem("workTasks")) || [];
  shoparr = JSON.parse(localStorage.getItem("shopTasks")) || [];
  codearr = JSON.parse(localStorage.getItem("codeTasks")) || [];
  healtharr = JSON.parse(localStorage.getItem("healthTasks")) || [];
  educationarr = JSON.parse(localStorage.getItem("educationTasks")) || [];
  otherarr = JSON.parse(localStorage.getItem("otherTasks")) || [];
  totaltaskarr = JSON.parse(localStorage.getItem("totalTasks")) || [];

  personaltask();
  worktask();
  shoptask();
  codetask();
  healthtask();
  educationtask();
  othertask();
  totaltasklload()
}

loadTasks()

