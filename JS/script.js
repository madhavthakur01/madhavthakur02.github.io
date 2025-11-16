  // Anchor as submit trigger
  document.getElementById('submitBtn').addEventListener('click', function(e) {
    e.preventDefault();
    var form = document.getElementById("my-form");
    // Do built-in HTML validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    // Custom submit, trigger event for handleSubmit:
    form.requestSubmit();
  });

  // Formspree AJAX submission & status handling
  var form = document.getElementById("my-form");
  async function handleSubmit(event) {
    event.preventDefault();
    var status = document.getElementById("my-form-status");
    var data = new FormData(form);
    fetch(form.action, {
      method: form.method,
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        status.innerHTML = "Thanks for your submission! I'll reachyou soon as soon possible.";
        form.reset();
        status.style.color = '#1220eb';
      } else {
        response.json().then(data => {
          if (Object.hasOwn(data, 'errors')) {
            status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
          } else {
            status.innerHTML = "Oops! There was a problem submitting your form";
          }
          status.style.color = '#ff4343';
        });
      }
    }).catch(error => {
      status.innerHTML = "Oops! There was a problem submitting your form";
      status.style.color = '#ff4343';
    });
  }
  form.addEventListener("submit", handleSubmit);
