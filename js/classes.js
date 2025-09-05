export class CrudCrud {
  static url = "https://crudcrud.com/api/b9a09aef30844b1d859a26a4259ecfa3";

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
