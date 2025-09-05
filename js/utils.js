export function createElement(data) {
  const div = document.createElement("div");
  div.innerHTML = `
            <p>${data.nome}</p>
            <p>${data.email}</p>
            <p>${data.telefone}</p>
            <button id='btn-delete-${data._id}' >Deletar</button>
          `;
  return div;
}

const validators = {
  nome: {
    required: {
      value: true,
      message: "O nome é obrigatório",
    },
    minLength: {
      value: 3,
      message: "O nome deve ter no mínimo 3 caracteres",
    },
    pattern: {
      value: /^[A-Za-zÀ-ÿ\s]+$/,
      message: "O nome deve conter apenas letras e espaços",
    },
  },
  email: {
    required: {
      value: true,
      message: "O e-mail é obrigatório",
    },
    pattern: {
      value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i,
      message: "Por favor, insira um e-mail válido",
    },
  },
  telefone: {
    required: {
      value: true,
      message: "O telefone é obrigatório",
    },
    pattern: {
      value: /^\(?[0-9]{2}\)?[0-9]{4,5}-?[0-9]{4}$/,
      message: "Formato inválido. Use (99) 99999-9999 ou 99999-9999",
    },
  },
};

function validateField(fieldName, value) {
  const fieldValidators = validators[fieldName];
  if (!fieldValidators) return "";

  for (const [rule, { value: ruleValue, message }] of Object.entries(
    fieldValidators
  )) {
    if (rule === "required" && ruleValue && !value.trim()) {
      return message;
    }

    if (rule === "minLength" && value.length < ruleValue) {
      return message;
    }

    if (rule === "pattern" && value && !ruleValue.test(value)) {
      return message;
    }
  }

  return "";
}

export function validateForm(formData) {
  const errors = {};
  let isValid = true;

  Object.keys(validators).forEach((field) => {
    const error = validateField(field, formData[field] || "");
    if (error) {
      errors[field] = error;
      isValid = false;
    }
  });

  return { isValid, errors };
}
