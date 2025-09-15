var data = document.querySelector(".data");
var input = document.querySelector(".input-data");
var inputdata = "";
var editId = null;
// getData = (e) => {
//   // console.log(e.target.value)
//   inputdata = e.target.value;
// };

todoData = (todo) => {
  data.innerHTML = "";
  todo.forEach((todo) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("todo-item");
    const btndiv = document.createElement("div");
    btndiv.classList.add("btn");

    const newData = document.createElement("p");
    newData.textContent = todo.list;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.onclick = () => {
      fetch(`http://localhost:1003/data/${todo.id}`, {
        method: "DELETE",
      })
        .then((res) => {
          return res.json();
        })
        .then((result) => {
          todoData(result.data);
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    };

    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";

    editbtn.onclick = () => {
      input.value = todo.list;
      inputdata = todo.list;
      editId = todo.id;
    };
    const checkbtn = document.createElement("input");
    checkbtn.type = "checkbox";
    checkbtn.addEventListener("change", (e) => {
      if (e.target.checked) {
        itemDiv.style.boxShadow = "0px 0px 10px green";
      } else {
        itemDiv.style.boxShadow = "0px 0px 10px black";
      }
    });

    itemDiv.appendChild(newData);
    btndiv.appendChild(deleteBtn);
    btndiv.appendChild(editbtn);
    btndiv.appendChild(checkbtn);
    itemDiv.appendChild(btndiv);
    data.appendChild(itemDiv);

    console.log(todo.list);
  });
};

addData = () => {
  inputdata = input.value;

  if (inputdata.trim() === "") return;
  if (editId) {
    fetch(`http://localhost:1003/data/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ list: inputdata }),
    })
      .then((res) => {
        return res.json();
      })
      .then((result) => {
        //   console.log("data sended", data);
        //   todoData(result.data);
        getbackData();
        editId = null;
      })
      .catch((err) => {
        console.log("Error", err);
      });
  } else {
    fetch("http://localhost:1003/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ list: inputdata }),
    })
      .then((res) => {
        return res.json();
      })
      .then((result) => {
        //   console.log("data sended", data);
        //   todoData(result.data);
        getbackData();
      })
      .catch((err) => {
        console.log("Error", err);
      });
  }

  input.value = "";
};

getbackData = () => {
  fetch("http://localhost:1003/getdata")
    .then((res) => {
      return res.json();
    })
    .then((result) => {
      todoData(result.data);
    })
    .catch((err) => {
      console.log("error", err);
    });
};

// input.addEventListener("change", getData);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addData();
  }
});
