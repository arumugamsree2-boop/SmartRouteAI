// 🔐 LOGIN
function login(){
  let u = document.getElementById("user").value;
  let p = document.getElementById("pass").value;

  if(u=="Minion" && p=="Minion@123"){
    document.getElementById("loginScreen").style.display="none";
    document.getElementById("appScreen").style.display="block";
  }else{
    document.getElementById("error").innerText="❌ Wrong Login";
  }
}

// 📊 CHART
let chart;
window.onload = function(){
  const ctx = document.getElementById("chart").getContext('2d');
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ["Morning","Afternoon","Evening","Night"],
      datasets: [{
        label: "Sales",
        data: [20,30,50,15],
        backgroundColor: '#00c6ff'
      }]
    }
  });
};

// 🤖 SUGGESTION
function suggest(){
  let product = document.getElementById("product").value;
  let district = document.getElementById("district").value;
  let time = document.getElementById("time").value;

  if(product==""){
    alert("Enter product");
    return;
  }

  let place = district + " Market";

  let box = document.getElementById("chatbox");
  box.innerHTML += `<p>👤 ${product} - ${district} (${time})</p>`;
  box.innerHTML += `<p>🤖 Sell at <b>${place}</b></p><hr>`;

  // Map update
  document.getElementById("map").src =
    "https://maps.google.com/maps?q=" + encodeURIComponent(place) + "&output=embed";

  // Chart update
  chart.data.datasets[0].data = [
    Math.floor(Math.random()*50),
    Math.floor(Math.random()*50),
    Math.floor(Math.random()*50),
    Math.floor(Math.random()*50)
  ];
  chart.update();
}