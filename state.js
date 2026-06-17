let url = "http://universities.hipolabs.com/search?country=India&name=";

let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
  let state = document.querySelector("input").value;

  let colleges = await getClg(state);

  show(colleges);
});

function show(colleges) {
  let list = document.querySelector("#list");
  list.innerHTML = "";

  for (let col of colleges) {
    let li = document.createElement("li");
    li.innerText = col.name;
    list.appendChild(li);
  }
}

async function getClg(state) {
  try {
    let res = await axios.get(url + state);
    return res.data;
  } catch (err) {
    console.log(err);
    return [];
  }
}
