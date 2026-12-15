(function () {
  const form = document.getElementById("contactForm");
  const confirmation = document.getElementById("contactConfirmation");
  const resetButton = document.getElementById("contactReset");

  if (!form || !confirmation) return;

  const fields = [
    {
      input: document.getElementById("contactName"),
      error: document.getElementById("contactNameError"),
      requiredMessage: "Enter your name.",
      validate: function (value) {
        return value.trim() ? "" : this.requiredMessage;
      }
    },
    {
      input: document.getElementById("contactEmail"),
      error: document.getElementById("contactEmailError"),
      requiredMessage: "Enter your email address.",
      validate: function (value) {
        if (!value.trim()) return this.requiredMessage;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
          ? ""
          : "Enter a valid email address.";
      }
    },
    {
      input: document.getElementById("contactPhone"),
      error: document.getElementById("contactPhoneError"),
      requiredMessage: "Enter your phone number.",
      validate: function (value) {
        const trimmed = value.trim();
        if (!trimmed) return this.requiredMessage;
        if (!/^[+()\d\s.-]+$/.test(trimmed)) {
          return "Enter a valid phone number.";
        }
        const digits = trimmed.replace(/\D/g, "");
        return digits.length >= 7 && digits.length <= 15
          ? ""
          : "Enter a valid phone number.";
      }
    },
    {
      input: document.getElementById("contactAddress"),
      error: document.getElementById("contactAddressError"),
      requiredMessage: "Enter your address.",
      validate: function (value) {
        return value.trim() ? "" : this.requiredMessage;
      }
    },
    {
      input: document.getElementById("contactSubject"),
      error: document.getElementById("contactSubjectError"),
      requiredMessage: "Add a subject.",
      validate: function (value) {
        return value.trim() ? "" : this.requiredMessage;
      }
    },
    {
      input: document.getElementById("contactMessage"),
      error: document.getElementById("contactMessageError"),
      requiredMessage: "Write a message.",
      validate: function (value) {
        return value.trim() ? "" : this.requiredMessage;
      }
    }
  ].filter(function (field) {
    return field.input && field.error;
  });

  function setError(field, message) {
    field.error.textContent = message;
    field.error.hidden = !message;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(field) {
    const message = field.validate(field.input.value);
    setError(field, message);
    return !message;
  }

  fields.forEach(function (field) {
    field.input.addEventListener("input", function () {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach(function (field) {
      const valid = validateField(field);
      if (!valid && !firstInvalid) firstInvalid = field.input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Front-end demo only: nothing is transmitted or stored.
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      fields.forEach(function (field) {
        setError(field, "");
      });
      confirmation.hidden = true;
      form.hidden = false;
      fields[0]?.input.focus();
    });
  }
})();
