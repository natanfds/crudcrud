import { createElement } from "./utils.js";
import { CrudCrud } from "./classes.js";
import { validateForm } from "./utils.js";

const form = document.querySelector("#form");
const inputNome = document.querySelector("#nome");
const inputEmail = document.querySelector("#email");
const inputTelefone = document.querySelector("#telefone");
const readDiv = document.querySelector("#read");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    nome: inputNome.value.trim(),
    email: inputEmail.value.trim(),
    telefone: inputTelefone.value.trim(),
  };

  const { isValid, errors } = validateForm(data);

  if (!isValid) {
    Object.entries(errors).forEach(([field, message]) => {
      alert(message);
    });
    return;
  }

  try {
    await CrudCrud.post(data);
    await updateClientes();
    alert("Cliente adicionado com sucesso");
    form.reset();
  } catch (err) {
    alert(err);
  }
});

async function updateClientes() {
  try {
    const data = await CrudCrud.getAll();
    readDiv.innerHTML = "";
    if (data.length === 0) {
      readDiv.innerHTML = "Nenhum cliente cadastrado";
      return;
    }
    data.forEach((el) => {
      const div = createElement(el);

      document.querySelector("#read").appendChild(div);
      const btnDelete = document.querySelector(`#btn-delete-${el._id}`);
      btnDelete.addEventListener("click", async (e) => {
        try {
          await CrudCrud.delete(el._id);
          updateClientes();
        } catch (err) {
          alert(err);
        }
      });
    });
  } catch (err) {
    alert(err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateClientes();
});
