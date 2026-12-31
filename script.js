async function formvalidate(event) {
    event.preventDefault();

    const form = event.target;
    const formdata = {
        firstname: document.getElementById("firstname").value,
        lastname: document.getElementById("lastname").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };
    const status = document.getElementById("status");

    status.textContent = "Submitting...";
    status.style.color = "";

    try {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formdata)
        });
        const data = await response.json();

        status.textContent = data.message || "Request completed";
        status.style.color = response.ok ? "green" : "red";

        if (response.status === 201) {
            form.reset();
        }
    } catch (error) {
        status.textContent = "Unable to reach the server";
        status.style.color = "red";
    }

    return false;
}