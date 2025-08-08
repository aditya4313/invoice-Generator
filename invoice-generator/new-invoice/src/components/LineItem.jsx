import React, { useState, useEffect } from 'react';

const LineItem = ({ item, onItemChange, onRemoveItem, errors }) => {
  const [isNew, setIsNew] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsNew(false), 300);
    return () => clearTimeout(timer);
  }, []);

 
  const itemClasses = `
    line-item 
    ${isNew ? 'line-item-enter' : ''} 
    ${item.isExiting ? 'line-item-exit' : ''}
  `;

  return (
    <div className={itemClasses.trim()}>
      <input
        type="text"
        value={item.description}
        onChange={(e) => onItemChange(item.id, 'description', e.target.value)}
        placeholder="Item description"
        className="form-input line-item-desc"
      />
      <input
        type="text"
        value={item.quantity}
        onChange={(e) => onItemChange(item.id, 'quantity', e.target.value)}
        placeholder="Qty"
        className={`form-input line-item-qty text-center ${errors.quantity ? 'invalid' : ''}`}
      />
      <input
        type="text"
        value={item.rate}
        onChange={(e) => onItemChange(item.id, 'rate', e.target.value)}
        placeholder="Rate"
        className={`form-input line-item-rate text-right ${errors.rate ? 'invalid' : ''}`}
      />
      <button
        onClick={() => onRemoveItem(item.id)}
        className="btn btn-danger line-item-remove-btn"
      >
        Remove
      </button>
    </div>
  );
};

export default LineItem;
