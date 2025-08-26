import React from 'react'

function IngredientCard({ name, date, price, qty, tag, onClick }) {
  return (
    <div className="ingredient-card" role="button" tabIndex={0} onClick={onClick}>
      <div className="card-header">
        <h3 className="card-title" title={name}>{name}</h3>
        <span className="tag">{tag}</span>
      </div>
      <div className="meta-row">
        <div className="date">{date}</div>
      </div>
      <div className="separator" />
      <div className="card-content">
        <div className="left-col">
          <div className="value">${price}</div>
          <div className="label">Price</div>
        </div>
        <div className="right-col">
          <div className="value">{qty}</div>
          <div className="label">Qty Purchased</div>
        </div>
      </div>
    </div>
  )
}

export function IngredientsModule({ data, onOpenDetail }) {
  return (
    <div className="ingredients-wrap container-1200">
      <div className="ingredients-grid">
        {data.map((ingredient, idx) => (
          <IngredientCard key={idx} {...ingredient} onClick={() => onOpenDetail(ingredient)} />
        ))}
      </div>
    </div>
  )
}



