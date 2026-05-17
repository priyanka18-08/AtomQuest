function loadGoals() {

    fetch("http://localhost:5000/api/goals")
    .then(res => res.json())
    .then(data => {

        let container = document.getElementById("goals");
        container.innerHTML = "";

        if (!data || data.length === 0) {
            container.innerHTML = "<h3>No goals found</h3>";
            return;
        }

        data.forEach(goal => {

            container.innerHTML += `
                <div class="card">
                    <h3>${goal.title}</h3>
                    <p>Target: ${goal.target}</p>
                    <p>Weightage: ${goal.weightage}</p>
                    <p>Status: <b>${goal.status}</b></p>

                    <button onclick="updateStatus('${goal._id}', 'Approved')"
                        style="background:green;color:white;padding:5px;margin-right:5px;">
                        Approve
                    </button>

                    <button onclick="updateStatus('${goal._id}', 'Rejected')"
                        style="background:red;color:white;padding:5px;">
                        Reject
                    </button>
                </div>
            `;
        });

    })
    .catch(err => console.log(err));
}

function updateStatus(id, status) {

    fetch(`http://localhost:5000/api/goals/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    })
    .then(res => res.json())
    .then(() => {
        alert("Status Updated!");
        loadGoals(); // refresh dashboard
    })
    .catch(err => console.log(err));
}

// load on page start
loadGoals();