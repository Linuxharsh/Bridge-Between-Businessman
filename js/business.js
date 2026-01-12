function postIdea() {
  const idea = document.getElementById("idea").value;
   
  db.collection("idea").add({idea, createdAt: new Date()});
  logAction("Busnissman idea posted", "Businessman");
  alert("Idea posted successfully!");
}