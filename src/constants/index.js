import { AlertOctagon, AlertTriangle, Info } from "lucide-react";

export const LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "React (JSX)",
  "Python",
  "Java",
  "Go",
];

export const SAMPLE_CODE = `function getUserData(id) {
  var users = fetchUsers()
  for (var i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      return users[i]
    }
  }
}

function renderList(items) {
  let html = ""
  items.map(item => {
    html += "<li>" + item.name + "</li>"
  })
  document.getElementById("list").innerHTML = html
}`;

export const SEVERITY = {
  high: { label: "High", cssVar: "coral", Icon: AlertOctagon },
  medium: { label: "Medium", cssVar: "amber", Icon: AlertTriangle },
  low: { label: "Low", cssVar: "teal", Icon: Info },
};

export const FILTERS = ["all", "high", "medium", "low"];
