function ProdutoCard({ nome, preco, imagem, descricao }) {
  return (
    <div className="produto-card">
      <img src={imagem} alt={nome} className="produto-imagem" />
      <div className="produto-card-body">
        <span className="produto-tag">Produto</span>
        <h3>{nome}</h3>
        <p className="produto-descricao">{descricao}</p>
        <div className="produto-card-footer">
          <p className="produto-preco">
            <sup>R$</sup>{Number(preco).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProdutoCard;