import React from 'react';
import LineItem from './LineItem.jsx';

const InvoiceForm = ({ clientName, setClientName, invoiceDate, setInvoiceDate, lineItems, onItemChange, onAddItem, onRemoveItem, validationErrors }) => {
  return (
    <div className="card">
      <h2 className="card-title">Invoice Details</h2>
      
      <div className="card-body">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="clientName">Client Name</label>
            <input
              type="text"
              id="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g., John Doe"
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="invoiceDate">Invoice Date</label>
            <input
              type="date"
              id="invoiceDate"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="form-input"
            />
          </div>
        </div>
        <h3 className="section-title">Line Items</h3>
        <div className="line-item-container">
          {lineItems.map(item => (
            <LineItem
              key={item.id}
              item={item}
              onItemChange={onItemChange}
              onRemoveItem={onRemoveItem}
              errors={validationErrors[item.id] || {}}
            />
          ))}
        </div>
      </div>
      
      <button onClick={onAddItem} className="btn btn-primary">
        + Add Line Item
      </button>
    </div>
  );
};

export default InvoiceForm;
