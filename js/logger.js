function logAction(action, user){
  console.log(`[LOG] Action: ${action}, by ${user}`);
  db.collection("logs").add({action, user, Timestamp:new Date()});
}