function loadTasks() {
	fetch("/tasks")
		.then((res) => res.json())
		.then((tasks) => {
			const list = document.getElementById("taskList");
			list.innerHTML = "";

			tasks.forEach((task) => {
				let li = document.createElement("li");

				if (task.done) {
					li.innerHTML = "<s>" + task.text + "</s>";
				} else {
					li.innerHTML =
						task.text +
						"<button onclick=completeTask(" +
						task.id +
						")>Done</button>";
				}

				list.appendChild(li);
			});
		});
}

function addTask() {
	const input = document.getElementById("taskInput");

	fetch("/tasks", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			text: input.value,
		}),
	}).then(() => {
		input.value = "";
		loadTasks();
	});
}

function completeTask(id) {
	console.log("x");
	fetch("/tasks/" + id, {
		method: "PUT",
		done: true,
	}).then(() => loadTasks());
	console.log("y");
}

loadTasks();
