function loadGoals() {

    fetch("http://localhost:5000/api/goals")
    .then(res => res.json())
    .then(data => {

        let container = document.getElementById("goals");
        container.innerHTML = "";

        data.forEach(goal => {

            container.innerHTML += `
                <div style="border:1px solid black; padding:10px; margin:10px;">
                    <h3>Title: ${goal.title}</h3>
                    <p>Target: ${goal.target}</p>
                    <p>Weightage: ${goal.weightage}</p>
                    <p>Status: ${goal.status}</p>
                </div>
            `;
        });
    })
    .catch(err => {
        console.log(err);
        alert("Cannot fetch data from backend");
    });
}

loadGoals();