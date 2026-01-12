function postSolution() {
  const solution = document.getElementById("solution").value;

  db.collection("solutions").add({
    solution,
    createdAt: new Date()
  });

  logAction("Advisor Solution Posted", "Advisor");
}
  alert("Solution posted successfully!");