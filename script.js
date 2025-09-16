// Smooth Scroll para os links do menu e botão de consulta
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60, // Compensa o header fixo
        behavior: "smooth"
      });
    }
  });
});

// Pequeno efeito ao rolar a página (destaque do header)
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#0b1a3d";
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
  } else {
    header.style.backgroundColor = "#0b1a3d";
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)";
  }
});

// Seleciona todos os links dentro da section contato
const contatoLinks = document.querySelectorAll('#contato a');

contatoLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    // WhatsApp
    if (link.href.includes('wa.me')) {
      e.preventDefault(); // impede comportamento padrão
      const numero = link.href.split('wa.me/')[1];
      const mensagem = encodeURIComponent(link.dataset.msg || "");
      window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
    }

    // Email
    else if (link.href.includes('mailto:')) {
      e.preventDefault(); // impede comportamento padrão
      const email = link.href.replace('mailto:', '');
      const subject = encodeURIComponent(link.dataset.subject || "");
      const body = encodeURIComponent(link.dataset.body || "");
      // Abre diretamente no cliente de email
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    }
  });
});
