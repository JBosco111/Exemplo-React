function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="produto-card">
      <img src={imagem} alt={nome} className="produto-imagem" />
      <div className="produto-info">
        <h3>{nome}</h3>
        <p className="produto-preco">R$ {Number(preco).toFixed(2)}</p>
        <p className="produto-descricao">{descricao}</p>
      </div>
    </div>
  );
}

export default ProdutoCard;