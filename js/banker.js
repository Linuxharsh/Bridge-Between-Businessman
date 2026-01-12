function postLoan(){
  const loan= document.getElementById("loan").value;

  db.collection("loan").add({loan, createdAt: new Date()});
  logAction("Banker Loan posted", "Banker");
  alert("Loan posted successfully!");
}