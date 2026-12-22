// Edite os produtos abaixo. Cada produto pode ter 3 ou mais fotos.
// Coloque as imagens na pasta assets/images e informe o nome do arquivo em "fotos".
const produtos = [
  {id:1,categoria:"time",tipo:"Camisa de time",nome:"Camisa São Paulo",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/camisa sp frente.jpeg","assets/images/camisa sp costas.jpeg","assets/images/camisa sp detalhe.jpeg"]},
  {id:2,categoria:"time",tipo:"Camisa de time",nome:"Camisa AC Milan Retrô 2006/07",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/camisa listras frente.jpeg","assets/images/camisa listras costas.jpeg","assets/images/camisa listras detalhes.jpeg"]},
  {id:3,categoria:"time",tipo:"Camisa de time",nome:"Camisa Real Madrid 3ª Uniforme 2024/25 – Branca",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/time branco frente.jpeg","assets/images/time branco costas.jpeg","assets/images/time branco detalhes.jpeg"]},
  {id:4,categoria:"time",tipo:"Camisa de time",nome:"Camisa Real Madrid – Modelo 3 - Azul",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/time azul frente.jpeg","assets/images/time azul costas.jpeg","assets/images/time azul detalhes.jpeg"]},
  {id:5,categoria:"time",tipo:"Camisa de time",nome:"Camisa do Palmeiras - Edição Avanti 25/26",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/palmeiras frente.jpeg","assets/images/palmeiras costas.jpeg","assets/images/palmeiras detalhes.jpeg"]},
  {id:6,categoria:"time",tipo:"Camisa de time",nome:"Camisa Palmeiras Puma Retrô – Verde e Branca",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/palmeiras 2 frente.jpeg","assets/images/palmeiras 2 costas.jpeg","assets/images/palmeiras 2 detalhes.jpeg"]},
  {id:7,categoria:"time",tipo:"Camisa de time",nome:"Camisa Comemorativa Corinthians 2026",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/corintias frente.jpeg","assets/images/corinthias costas.jpeg","assets/images/detalhe corintias frente.jpeg","assets/images/detalhe corintias lado.jpeg"]},
  {id:8,categoria:"time",tipo:"Camisa de time",nome:"Camisa AC Milan 2013/14 - 3° Uniforme - Adidas",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/dourada frente.jpeg","assets/images/dourada costas.jpeg","assets/images/dourada detalhes.jpeg"]},
  {id:9,categoria:"time",tipo:"Camisa de time",nome:"Inter de Milão 2025/26 - Nike",preco:"R$ 89,90",tamanhos:["G","GG"],fotos:["assets/images/time azul marinho frente.jpeg","assets/images/time azul marinho detalhe.jpeg","assets/images/camisa time azul marinho costas.jpeg"]},
  {id:10,categoria:"peruana",tipo:"Camisa peruana",nome:"Camisa Peruana - Modelo 01",preco:"R$ 79,90",tamanhos:["G","GG"],fotos:["assets/images/camisa branca boss frente.jpeg","","assets/images/detalhe boss branca.jpeg"]},
  {id:11,categoria:"peruana",tipo:"Camisa peruana",nome:"Camisa Peruana Lacoste Vermelha",preco:"R$ 79,90",tamanhos:["G","GG"],fotos:["assets/images/camisa vermelha lacoste frente.jpeg","assets/images/camisa vermelha lacoste costas.jpeg","assets/images/detalhes lacoste vermelha.jpeg"]},
  {id:12,categoria:"peruana",tipo:"Camisa peruana",nome:"Camisa Peruana Diesel",preco:"R$ 79,90",tamanhos:["G","GG"],fotos:["assets/images/frente camisa branca diesel.jpeg","assets/images/camisa branca diesel costas.jpeg","assets/images/detalhes camisa branca diesel.jpeg"]},
  {id:13,categoria:"peruana",tipo:"Camisa peruana",nome:"Camisa Peruana Lacoste - Edição Especial Miami Open 2026",preco:"R$ 79,90",tamanhos:["G","GG"],fotos:["assets/images/camisa mar frente.jpeg","assets/images/camisa azul mar tropical.jpeg","assets/images/camisa mar tropical detalhes.jpeg"]},
  {id:14,categoria:"peruana",tipo:"Camisa peruana",nome:"Camisa Peruana Hugo Boss - Azul Marinho",preco:"R$ 79,90",tamanhos:["G","GG"],fotos:["assets/images/camisa hugo azul marinho costas.jpeg","assets/images/camisa hugo azul marinho frente.jpeg","assets/images/detalhes azul marinho hugo.jpeg"]},
  {id:15,categoria:"bermuda",tipo:"Bermuda",nome:"Bermuda Preta - Nike",preco:"R$ 69,90",tamanhos:["GG"],fotos:["assets/images/vermuda frente.jpeg","assets/images/vermuda preta.jpeg","images/detalhe bermuda.jpeg"]}
];
const whatsapp = "5561993168607"; // WhatsApp da loja. Altere se precisar.
const lista = document.getElementById("product-list");

function renderizar(filtro="todos"){
  lista.innerHTML="";
  const itens=produtos.filter(p=>filtro==="todos"||p.categoria===filtro);
  if(!itens.length){lista.innerHTML='<p class="empty">Nenhum produto nesta categoria ainda.</p>';return;}
  itens.forEach(p=>{
    const card=document.createElement("article");
    card.className="product-card";
    const fotos=p.fotos.map((src,i)=>`<img src="${src}" alt="${p.nome} - foto ${i+1}" onerror="this.classList.add('placeholder');this.src='assets/images/placeholder.svg'">`).join("");
    card.innerHTML=`
      <div class="gallery"><div class="gallery-track">${fotos}</div><span class="gallery-hint">← deslize para ver mais →</span></div>
      <div class="card-body">
        <p class="category">${p.tipo}</p><h3>${p.nome}</h3><p class="price">${p.preco}</p>
        <span class="field-label">TAMANHOS DISPONÍVEIS</span>
        <div class="size-options">${p.tamanhos.map(t=>`<button class="size-btn" type="button" data-size="${t}">${t}</button>`).join("")}</div>
        <label class="field-label" for="availability-${p.id}">DISPONIBILIDADE</label>
        <select class="availability" id="availability-${p.id}"><option>Pronta entrega</option><option>Por encomenda</option></select>
        <a class="order-btn" href="#" role="button">Pedir pelo WhatsApp ↗</a>
      </div>`;
    let tamanho="";
    card.querySelectorAll(".size-btn").forEach(btn=>btn.addEventListener("click",()=>{
      card.querySelectorAll(".size-btn").forEach(b=>b.classList.remove("selected"));
      btn.classList.add("selected");tamanho=btn.dataset.size;
    }));
    card.querySelector(".order-btn").addEventListener("click",e=>{
      e.preventDefault();
      if(!tamanho){alert("Escolha um tamanho antes de fazer o pedido.");return;}
      const disponibilidade=card.querySelector(".availability").value;
      const msg=`Olá! Tenho interesse neste produto da traVstore:\nProduto: ${p.nome}\nPreço: ${p.preco}\nTamanho: ${tamanho}\nDisponibilidade: ${disponibilidade}\nGostaria de mais informações para realizar o pedido.`;
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`,"_blank");
    });
    lista.appendChild(card);
  });
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderizar(btn.dataset.filter);
}));
renderizar();
