import { useState, useEffect } from "react";
import ProdutoCard from "./components/ProdutoCard";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const [formProduto, setFormProduto] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: "",
  });

  useEffect(() => {
    setCarregando(true);
    const timer = setTimeout(() => {
      setProdutos([
        {
          id: 1,
          nome: "Teclado Mecânico",
          preco: 299.90,
          imagem: "https://placehold.co/200x150?text=Teclado",
          descricao: "Teclado mecânico com switches blue, RGB e ABNT2.",
        },
        {
          id: 2,
          nome: "Mouse Gamer",
          preco: 149.90,
          imagem: "https://placehold.co/200x150?text=Mouse",
          descricao: "Mouse com 6400 DPI, 6 botões e iluminação RGB.",
        },
        {
          id: 3,
          nome: "Monitor 24\"",
          preco: 899.00,
          imagem: "https://placehold.co/200x150?text=Monitor",
          descricao: "Monitor Full HD 75Hz com painel IPS.",
        },
      ]);
      setCarregando(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmitProduto = (e) => {
    e.preventDefault();
    const { nome, preco, descricao, imagem } = formProduto;

    if (!nome.trim() || !preco || !descricao.trim()) return;

    const novo = {
      id: Date.now(),
      nome: nome.trim(),
      preco: parseFloat(preco),
      descricao: descricao.trim(),
      imagem: imagem.trim() || "https://placehold.co/200x150?text=Produto",
    };

    setProdutos([...produtos, novo]);
    setFormProduto({ nome: "", preco: "", descricao: "", imagem: "" });
  };

  const handleChangeProduto = (e) => {
    setFormProduto({ ...formProduto, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <h1>Catálogo de Produtos</h1>

      {carregando ? (
        <p className="loading">Carregando produtos...</p>
      ) : (
        <div className="produtos-grid">
          {produtos.map((p) => (
            <ProdutoCard
              key={p.id}
              nome={p.nome}
              preco={p.preco}
              imagem={p.imagem}
              descricao={p.descricao}
            />
          ))}
        </div>
      )}

      <section className="form-section">
        <h2>Cadastrar Produto</h2>
        <form onSubmit={handleSubmitProduto}>
          <input
            type="text"
            name="nome"
            placeholder="Nome do produto *"
            value={formProduto.nome}
            onChange={handleChangeProduto}
            required
          />
          <input
            type="number"
            name="preco"
            placeholder="Preço *"
            min="0"
            step="0.01"
            value={formProduto.preco}
            onChange={handleChangeProduto}
            required
          />
          <textarea
            name="descricao"
            placeholder="Descrição *"
            value={formProduto.descricao}
            onChange={handleChangeProduto}
            required
          />
          <input
            type="text"
            name="imagem"
            placeholder="URL da imagem (opcional)"
            value={formProduto.imagem}
            onChange={handleChangeProduto}
          />
          <button type="submit">Cadastrar</button>
        </form>
      </section>
    </main>
  );
}

export default App;