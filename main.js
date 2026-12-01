document.getElementById("addBtn").addEventListener("click", function () {
  let name = document.getElementById("studentName").value;
  let g1 = document.getElementById("grade1").value;
  let g2 = document.getElementById("grade2").value;
  let g3 = document.getElementById("grade3").value;
  let attendance = document.getElementById("attendance").value;

  let errorBox = document.getElementById("errorBox");

  if (name === "") {
    errorBox.innerText = "اكتبي الاسم الأول!";
    return;
  }

  errorBox.innerText = "";

  let avg = (Number(g1) + Number(g2) + Number(g3)) / 3;

  let div = document.createElement("div");
  div.className = "card p-2 mt-2";
  div.innerText = name + " - المتوسط: " + avg.toFixed(1) + " - الحضور: " + attendance;

  document.body.appendChild(div);

  document.getElementById("studentName").value = "";
});