(function(){
  "use strict";
  const pathname = window.location.pathname || "";
  const isNested = /\/(Pm|Spare-part)\//i.test(pathname);
  const root = isNested ? "../" : "./";
  const links = [
    {label:"หน้าแรก", file:"index.html", key:"index"},
    {label:"Daily Report", file:"Daily%20Report.html", key:"daily"},
    {label:"Daily History", file:"Daily%20Report%20History.html", key:"daily-history"},
    {label:"PM Checklist", file:"Pm/PM%20Checklist.html", key:"pm"},
    {label:"PM History", file:"Pm/PM%20History.html", key:"pm-history"},
    {label:"Spare Parts", file:"Spare-part/spare-parts.html", key:"spare"},
    {label:"QR Generator", file:"qr-generator.html", key:"qr"}
  ];
  const currentFile = decodeURIComponent(pathname.split("/").pop() || "").toLowerCase();
  let currentKey = "";
  if(currentFile === "index.html" || currentFile === "Index.html".toLowerCase()) currentKey="index";
  else if(currentFile === "daily report.html") currentKey="daily";
  else if(currentFile === "daily report history.html") currentKey="daily-history";
  else if(currentFile === "pm checklist.html") currentKey="pm";
  else if(currentFile === "pm history.html") currentKey="pm-history";
  else if(currentFile === "spare-parts.html") currentKey="spare";
  else if(currentFile === "qr-generator.html") currentKey="qr";

  const nav = document.createElement("nav");
  nav.className = "tnc-portal-nav";
  nav.setAttribute("aria-label","TNC Application Navigation");
  const inner = document.createElement("div");
  inner.className = "tnc-portal-nav-inner";
  const home = document.createElement("a");
  home.className = "tnc-portal-home";
  home.href = root + "index.html";
  home.innerHTML = '<span class="tnc-portal-home-icon">T</span><span>TNC MAINTENANCE</span>';
  inner.appendChild(home);

  const menu = document.createElement("div");
  menu.className = "tnc-portal-links";
  links.forEach(item=>{
    const a=document.createElement("a");
    a.href=root+item.file;
    a.textContent=item.label;
    if(item.key===currentKey){
      a.classList.add("is-current");
      a.setAttribute("aria-current","page");
    }
    menu.appendChild(a);
  });
  inner.appendChild(menu);
  nav.appendChild(inner);
  document.body.insertBefore(nav,document.body.firstChild);
})();
