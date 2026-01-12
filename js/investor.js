function postInvestorProposal() {
  const proposal = document.getElementById("Proposal").value;

  db.collection("proposals").add({proposal, createdAt: new Date()});
  logAction("Investor Proposal posted", "Investor");
  alert("Proposal posted successfully!");
}