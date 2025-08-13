function criarLinks() {
  const links = [
    {
      url: "https://cafeteria-senac-nine.vercel.app/",
      label: "código de test da cafeteria",
      caption: "Minha cafeteria",
      icon: "fa-coffee"  
    },

    {
        url: "https://wa.me/5551980339056",
        label: "whatsapp",
        caption: "meu whatsapp",
        icon: "fa-comment"
    },

    {
        url: "https://github.com/diogoDJ7",
        label: "github",
        caption: "git",
        icon: "fa-github"
    },

 
  ];

  const container = document.getElementById("links-container");

  links.forEach(item => {
    const a = document.createElement("a");
    a.href = item.url;
    a.textContent = item.label;
    a.title = item.caption;
    a.target = "_blank";
    a.style.display = "block";

    if (item.icon) {
      const icon = document.createElement("i");
      icon.className = `fa ${item.icon}`;
      icon.style.marginRight = "8px";
      a.prepend(icon);
    }

    container.appendChild(a);
  });
}

criarLinks();