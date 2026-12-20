const tickets = {
  "T-1048": { title: "Package marked delivered, but not received", customer: "Olivia Chen", category: "Delivery issue", priority: "High", next: "Verify carrier proof of delivery", message: "Hi, the tracking says my package was delivered this morning but I’ve checked the porch and lobby and it’s nowhere to be found. Could you help me figure out where it went?", draft: "Hi Olivia, I’m sorry your package hasn’t turned up. I’ll check the carrier’s delivery details and any proof-of-delivery photo now. Could you also confirm whether anyone else at your address may have accepted it?" },
  "T-1047": { title: "Can I change the delivery address?", customer: "Marcus Lee", category: "Order update", priority: "Normal", next: "Check fulfilment status before editing", message: "My order hasn’t shipped yet. Can you update the delivery address to my office?", draft: "Hi Marcus, I can check whether the order is still eligible for an address change. Please confirm the new address through the secure order page so we can verify it before making an update." },
  "T-1046": { title: "Question about your return window", customer: "Aisha Patel", category: "Returns", priority: "Low", next: "Share the current return policy", message: "I bought this about three weeks ago. Am I still able to return it?", draft: "Hi Aisha, I can help check that. Please share your order number and I’ll confirm the purchase date and the applicable return window." },
  "T-1045": { title: "Item arrived with a damaged corner", customer: "Daniel Kim", category: "Damaged item", priority: "Normal", next: "Request a photo and check replacement policy", message: "The box arrived with one corner crushed, and the item has a small dent. What should I do?", draft: "Hi Daniel, I’m sorry the item arrived damaged. Could you send a photo of the item and packaging? I’ll review it against our replacement policy and let you know the next step." }
};
const byId = id => document.getElementById(id);
let selected = "T-1048";

document.querySelectorAll(".ticket").forEach(row => row.addEventListener("click", () => {
  selected = row.dataset.id;
  document.querySelectorAll(".ticket").forEach(item => item.classList.toggle("selected", item === row));
  const ticket = tickets[selected];
  byId("detailTitle").textContent = ticket.title;
  byId("customerName").textContent = ticket.customer;
  document.querySelector(".ticket-id").textContent = `TICKET ${selected}`;
  document.querySelector(".message p").textContent = ticket.message;
  document.querySelector(".triage-row:nth-child(1) strong").textContent = ticket.category;
  document.querySelector(".triage-row:nth-child(2) strong").innerHTML = `${ticket.priority} <small>· rule suggestion</small>`;
  document.querySelector(".triage-row:nth-child(3) strong").textContent = ticket.next;
  byId("replyBox").value = ticket.draft;
  document.querySelector(".ticket-id").scrollIntoView({ block: "nearest" });
}));

byId("editRules").addEventListener("click", () => byId("ruleDialog").showModal());
byId("closeDialog").addEventListener("click", () => byId("ruleDialog").close());
byId("approveReply").addEventListener("click", () => {
  const toast = byId("toast");
  toast.textContent = "Demo only: reply approved locally. No message was sent.";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3500);
});
byId("newTicket").addEventListener("click", () => {
  const toast = byId("toast");
  toast.textContent = "Ticket creation is a visual prototype; connect an API to persist tickets.";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3500);
});

