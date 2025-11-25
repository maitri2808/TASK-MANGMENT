document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const heading = document.querySelector('.heading');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Get the target section ID from the href attribute
            const targetId = this.getAttribute('href').substring(1);

            // Hide all sections and heading
            document.querySelectorAll('section').forEach(section => {
                section.classList.add('hidden');
            });
            if (heading) heading.classList.add('hidden');

            // Show the clicked section
            const section = document.getElementById(targetId);
            if (section) section.classList.remove('hidden');
        });
    });
});


// user data 
const userId = document.getElementById("userid");
const userName = document.getElementById("username");
const btn = document.getElementById("btn");
const tbody = document.getElementById("tbody");
const update = document.getElementById("ab");

// console.log(userId, userName);
btn.addEventListener("click", (e) => {
    e.preventDefault();

    const data = {
        userId: userId.value,
        userName: userName.value
    }

    // console.log(data);

    const result = JSON.parse(localStorage.getItem("userData")) || []
    result.push(data)
    localStorage.setItem("userData", JSON.stringify(result))
    location.reload()
    getData();
})

// localStorage.setItem("userName", userName.value);//change

const getData = () => {
    const result = JSON.parse(localStorage.getItem("userData"))
    let table = ""
    result.forEach((element, index) => {
        table += `<tr>
        <td>${element.userId}</td>
        <td>${element.userName}</td>
        <td>
        <button class="btn btn-primary w-25" onclick="edit(${index})">Edit</button>
        <button class="btn btn-primary w-25" onclick="delet(${index})">Delete</button>
        </td>
    </tr>`
        tbody.innerHTML = table
    });

}
getData();

function edit(id) {
    const result = JSON.parse(localStorage.getItem("userData"))

    userId.value = result[id].userId
    userName.value = result[id].userName

    btn.style.display = "none"
    update.style.display = "inline-block"

    update.addEventListener("click", (e) => {
        e.preventDefault()
        const userData = {
            userId: userId.value,
            userName: userName.value
        }
        const finalData = JSON.parse(localStorage.getItem("userData")) || []
        finalData.splice(id, 1, userData)

        localStorage.setItem("userData", JSON.stringify(finalData))
        location.reload()
    })
}

function delet(del) {
    const result = JSON.parse(localStorage.getItem("userData"))
    result.splice(del, 1)
    localStorage.setItem("userData", JSON.stringify(result))
    location.reload()
}

//TASK DATA //

const name = document.querySelector("#name")
const description = document.querySelector("#description")
const status = document.querySelector("#status")
const user = document.querySelector("#user")
const btn1 = document.querySelector("#btn1")
const tbody1 = document.querySelector("#tbody1")
const update1 = document.querySelector("#ab1")
const selectOpt = document.querySelector("#selectOpt")


// fetch the username

const getUserName = () => {
    const result = JSON.parse(localStorage.getItem("userData"))
    let opt = ""
    result.map((element) => {
        // console.log(element.userName);
        opt += `<option>${element.userName}</option>`


        user.innerHTML = opt
    })
}
getUserName()

btn1.addEventListener("click", (e) => {
    e.preventDefault();

    const data = {
        name: name.value,
        description: description.value,
        status: status.value,
        user: user.value
    }
    // console.log(data);

    const result = JSON.parse(localStorage.getItem("userTask")) || []
    result.push(data)
    localStorage.setItem("userTask", JSON.stringify(result))
    location.reload()
    getData1();
})

const getData1 = () => {
    const result = JSON.parse(localStorage.getItem("userTask"))
    let table = ""
    result.forEach((element, index) => {
        table += `<tr>
                <td>${element.name}</td>
                <td>${element.description}</td>
                <td>${element.status}</td>
                <td>${element.user}</td>
                <td>
                    <button class="btn btn-primary " onclick="edit(${index})">Edit</button>
                    <button class="btn btn-primary " onclick="delet(${index})">Delete</button>
                </td>
            </tr>`
        tbody1.innerHTML = table
    });

}
getData1();

function edit(id) {
    const result = JSON.parse(localStorage.getItem("userTask"))

    name.value = result[id].name
    description.value = result[id].description
    status.value = result[id].status
    user.value = result[id].user

    btn1.style.display = "none"
    update1.style.display = "inline-block"

    update1.addEventListener("click", (e) => {
        e.preventDefault()
        const userTask = {
            name: name.value,
            description: description.value,
            status: status.value,
            user: user.value
        }
        const finalData = JSON.parse(localStorage.getItem("userTask")) || []
        finalData.splice(id, 1, userTask)

        localStorage.setItem("userTask", JSON.stringify(finalData))
        location.reload()
    })
}

function delet(del) {
    const result = JSON.parse(localStorage.getItem("userTask"))
    result.splice(del, 1)
    localStorage.setItem("userTask", JSON.stringify(result))
    location.reload()
}