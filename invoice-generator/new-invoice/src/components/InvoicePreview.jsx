import React from 'react';

const InvoicePreview = ({ clientName, invoiceDate, lineItems, subtotal, gst, total }) => {
    return (
        <div className="card">
           
            <div className="card-body">
              <h2 className="card-title">Live Preview</h2>
              <div className="preview-box">
                  <div className="preview-header">
                      <div>
                          <h3 className="font-bold" style={{fontSize: '1.5rem'}}>INVOICE</h3>
                          <p style={{color: '#6b7280'}}>Invoice #: <span>12345</span></p>
                      </div>
                      <div className="text-right">
                          <p className="font-semibold">Xportel</p>
                          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                          <p>C106/7, 4th Floor, Naraina Industrial Area,</p>
                          <p>Phase 1, New Delhi 110028</p>
                       </div>
                      </div>
                  </div>
                  <div className="preview-bill-info">
                      <div>
                          <p className="font-semibold" style={{color: '#4b5563'}}>Bill To:</p>
                          <p style={{fontWeight: '500'}}>{clientName || 'Client Name'}</p>
                      </div>
                      <div className="text-right">
                          <p className="font-semibold" style={{color: '#4b5563'}}>Invoice Date:</p>
                          <p>{invoiceDate || 'YYYY-MM-DD'}</p>
                      </div>
                  </div>
                  <table className="preview-table">
                      <thead>
                          <tr>
                              <th className="font-semibold">Description</th>
                              <th className="font-semibold text-center">Qty</th>
                              <th className="font-semibold text-right">Rate</th>
                              <th className="font-semibold text-right">Amount</th>
                          </tr>
                      </thead>
                      <tbody>
                          {lineItems.length > 0 ? (
                              lineItems.map(item => {
                                  const quantity = parseFloat(item.quantity) || 0;
                                  const rate = parseFloat(item.rate) || 0;
                                  return (
                                    <tr key={item.id}>
                                        <td>{item.description || '...'}</td>
                                        <td className="text-center">{quantity}</td>
                                        <td className="text-right">${rate.toFixed(2)}</td>
                                        <td className="text-right font-semibold">${(quantity * rate).toFixed(2)}</td>
                                    </tr>
                                  )
                              })
                          ) : (
                              <tr><td colSpan="4" className="text-center" style={{padding: '1rem', color: '#9ca3af'}}>No items added.</td></tr>
                          )}
                      </tbody>
                  </table>
                  <div className="totals-section">
                      <div className="totals-row">
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="totals-row">
                          <span>GST (18%)</span>
                          <span>${gst.toFixed(2)}</span>
                      </div>
                      <div className="totals-row totals-final font-bold">
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                      </div>
                  </div>
              </div>
            </div>
        </div>
    );
};

export default InvoicePreview;
