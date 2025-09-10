let data = JSON.parse(localStorage.getItem("object")) || [];   

function readAll() {

    localStorage.setItem("object", JSON.stringify(data));
    var tabledata = document.querySelector(".data_table");

    var object = localStorage.getItem('object');
    var objectdata = JSON.parse(object);
    var elements = "";

    objectdata.map(record => (
        elements  += `<tr>
            <td>${record.id}</td>
            <td>${record.name}</td>
            <td>${record.email}</td>
            <td>${record.phonenumber}</td>
            <td>${record.age}</td>
            <td>
                <button class="edit" onclick={edit(${record.id})}>Edit</button>
                <button class="delete" onclick={delet(${record.id})}>Delete</button>
            </td>
        </tr>`
    ))

    tabledata.innerHTML = elements;

}

function delet(id) {
    data = data.filter(rec => rec.id !== id);
    readAll();
}

function create() {
    document.querySelector(".create_form").style.display = "block";
    document.querySelector(".add_div").style.display = "none";
}
    
function add() {
    var name = document.querySelector(".name").value;
    var email = document.querySelector(".email").value;
    var phonenumber = document.querySelector(".phonenumber").value;
    var age = document.querySelector(".age").value;

    var newObj = { id: data.length + 1, name: name, email: email, phonenumber: phonenumber, age: age};
    data.push(newObj);

    /*document.querySelector(".add_div").style.display = "block";*/
    readAll();
    
}

function edit(id) {
    document.querySelector(".create_form").style.display = "none";
    document.querySelector(".update_form").style.display = "block";
    var obj = data.find(rec => rec.id === id);
    document.querySelector(".uname").value = obj.name;
    document.querySelector(".uemail").value = obj.email;
    document.querySelector(".uphonenumber").value = obj.phonenumber;
    document.querySelector(".uage").value = obj.age;
    document.querySelector(".id").value = obj.id;
}

function update(id) {
    var id = parseInt(document.querySelector(".id").value);
    var name = document.querySelector(".uname").value;
    var email = document.querySelector(".uemail").value;
    var phonenumber = document.querySelector(".uphonenumber").value;
    var age = document.querySelector(".uage").value;

    var index = data.findIndex(rec => rec.id === id);
    data[index] = {id, name, email, phonenumber, age};

    /*document.querySelector('update_form').style.display = "block";*/

    location.reload();
    readAll();


}