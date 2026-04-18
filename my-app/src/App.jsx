import { useState, useEffect } from "react";
import ProdutoCard from "./components/ProdutoCard";
import "./App.css";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [formProduto, setFormProduto] = useState({
    nome: "", preco: "", descricao: "", imagem: "",
  });

  useEffect(() => {
    setCarregando(true);
    const timer = setTimeout(() => {
      setProdutos([
        { id: 1, nome: "Teclado Mecânico", preco: 299.90, imagem: "https://placehold.co/400x260?text=Teclado", descricao: "Switches blue, RGB e layout ABNT2." },
        { id: 2, nome: "Mouse Gamer", preco: 149.90, imagem: "https://placehold.co/400x260?text=Mouse", descricao: "6400 DPI, 6 botões e iluminação RGB." },
        { id: 3, nome: 'Monitor 24"', preco: 899.00, imagem: "https://placehold.co/400x260?text=Monitor", descricao: "Full HD 75Hz com painel IPS." },
      ]);
      setCarregando(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleChangeProduto = (e) => {
    setFormProduto({ ...formProduto, [e.target.name]: e.target.value });
  };

  const handleSubmitProduto = (e) => {
    e.preventDefault();
    const { nome, preco, descricao, imagem } = formProduto;
    if (!nome.trim() || !preco || !descricao.trim()) return;
    const novo = {
      id: Date.now(),
      nome: nome.trim(),
      preco: parseFloat(preco),
      descricao: descricao.trim(),
      imagem: imagem.trim() || "https://placehold.co/400x260?text=Produto",
    };
    setProdutos([...produtos, novo]);
    setFormProduto({ nome: "", preco: "", descricao: "", imagem: "" });
  };

  const ticketMedio = produtos.length
    ? (produtos.reduce((acc, p) => acc + p.preco, 0) / produtos.length).toFixed(2)
    : "0,00";

  return (
    <main>
      <header className="page-header">
        <div>
          <h1>Catálogo de produtos</h1>
          <p>Gerencie e exiba seu inventário</p>
        </div>
        <span className="badge-count">{produtos.length} produtos</span>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total de produtos</div>
          <div className="stat-value">{produtos.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Ticket médio</div>
          <div className="stat-value">R$ {ticketMedio}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Mais recente</div>
          <div className="stat-value" style={{ fontSize: "0.95rem", paddingTop: "4px" }}>
            {produtos.length ? produtos[produtos.length - 1].nome : "—"}
          </div>
        </div>
      </div>

      <div className="section-label">Produtos</div>

      {carregando ? (
        <p className="loading">Carregando produtos...</p>
      ) : (
        <div className="produtos-grid">
          {produtos.map((p) => (
            <ProdutoCard key={p.id} nome={p.nome} preco={p.preco} imagem={p.imagem} descricao={p.descricao} />
          ))}
        </div>
      )}

      <section className="form-section">
        <h2>Cadastrar novo produto</h2>
        <form onSubmit={handleSubmitProduto}>
          <div className="form-row">
            <div className="form-group">
              <label>Nome do produto</label>
              <input type="text" name="nome" placeholder="Ex: Headset Pro" value={formProduto.nome} onChange={handleChangeProduto} required />
            </div>
            <div className="form-group">
              <label>Preço (R$)</label>
              <input type="number" name="preco" placeholder="0.00" min="0" step="0.01" value={formProduto.preco} onChange={handleChangeProduto} required />
            </div>
            <div className="form-group full">
              <label>Descrição</label>
              <textarea name="descricao" placeholder="Descreva o produto..." value={formProduto.descricao} onChange={handleChangeProduto} required />
            </div>
            <div className="form-group full">
              <label>URL da imagem <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(opcional)</span></label>
              <input type="text" name="imagem" placeholder="https://..." value={formProduto.imagem} onChange={handleChangeProduto} />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">Cadastrar produto</button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default App;