class CrudCrud {
  static url = "https://crudcrud.com/api/bb77b16c5b6b41b9b9807167bbb41445";

  static async getAll() {
    const response = await fetch(this.url + "/clientes");
    const data = await response.json();
    return data;
  }

  static async post(cliente) {
    const response = await fetch(this.url + "/clientes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cliente),
    });
    const data = await response.json();
    return data;
  }

  static async delete(id) {
    await fetch(`${this.url}/clientes/${id}`, {
      method: "DELETE",
    });
  }
}

const btnCreate = document.querySelector("#btn-create");
const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#email");
const inputTelefone = document.querySelector("#telefone");
const readDiv = document.querySelector("#read");

btnCreate.addEventListener("click", (e) => {
  e.preventDefault();
  const data = {
    nome: inputNome.value,
    email: inputEmail.value,
    telefone: inputTelefone.value,
  };
  CrudCrud.post(data).then(() => {
    updateClientes();
  });
});

function updateClientes() {
  CrudCrud.getAll().then((data) => {
    readDiv.innerHTML = "";
    data.forEach((el) => {
      const div = document.createElement("div");
      div.innerHTML = `
            <p>${el.nome}</p>
            <p>${el.email}</p>
            <p>${el.telefone}</p>
            <button id='btn-delete-${el._id}' >Deletar</button>
          `;

      document.querySelector("#read").appendChild(div);
      const btnDelete = document.querySelector(`#btn-delete-${el._id}`);
      btnDelete.addEventListener("click", (e) => {
        CrudCrud.delete(el._id).then(() => {
          updateClientes();
        });
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateClientes();
});
