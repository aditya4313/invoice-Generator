import React, { useState, useMemo } from 'react';
import InvoiceForm from './components/InvoiceForm.jsx';
import InvoicePreview from './components/InvoicePreview.jsx';
import './App.css'; // Assuming you have a CSS file for styles
import './styles.css'; // Importing styles for the invoice generator

// --- Main App Component ---
export default function App() {
    const [clientName, setClientName] = useState('Roushan Kumar');
    const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
    const [lineItems, setLineItems] = useState([
        { id: 1, description: 'E-commerce Website Development', quantity: 1, rate: 2500 },
        { id: 2, description: 'UI/UX Design Mockups', quantity: 10, rate: 150 },
    ]);
    const [validationErrors, setValidationErrors] = useState({});

    const validateLineItem = (item) => {
        const errors = {};
        if (isNaN(parseFloat(item.quantity)) || !isFinite(item.quantity)) {
            errors.quantity = true;
        }
        if (isNaN(parseFloat(item.rate)) || !isFinite(item.rate)) {
            errors.rate = true;
        }
        return errors;
    };

    const subtotal = useMemo(() => {
      return lineItems.reduce((acc, item) => {
          const quantity = parseFloat(item.quantity) || 0;
          const rate = parseFloat(item.rate) || 0;
          return acc + (quantity * rate);
      }, 0);
    }, [lineItems]);

    const gst = useMemo(() => subtotal * 0.18, [subtotal]);
    const total = useMemo(() => subtotal + gst, [subtotal, gst]);

    const handleItemChange = (id, field, value) => {
        const newItems = lineItems.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });

        const changedItem = newItems.find(item => item.id === id);
        const errors = validateLineItem(changedItem);
        setValidationErrors(prev => ({...prev, [id]: errors }));

        setLineItems(newItems);
    };

    const handleAddItem = () => {
      const newItemId = Date.now();
      setLineItems([...lineItems, { id: newItemId, description: '', quantity: 1, rate: 0 }]);
      setValidationErrors(prev => ({...prev, [newItemId]: {} }));
    };

    const handleRemoveItem = (id) => {
      // Add an "isExiting" flag to trigger the animation
      setLineItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, isExiting: true } : item
        )
      );

      // Wait for the animation to finish before removing the item from state
      setTimeout(() => {
        setLineItems(prevItems => prevItems.filter(item => item.id !== id));
        const newErrors = {...validationErrors};
        delete newErrors[id];
        setValidationErrors(newErrors);
      }, 300); // This duration must match the CSS animation duration
    };

    return (
        <div className="container">
            <h1 className="main-title">Invoice Generator</h1>
            <div className="grid-container">
                <InvoiceForm
                    clientName={clientName}
                    setClientName={setClientName}
                    invoiceDate={invoiceDate}
                    setInvoiceDate={setInvoiceDate}
                    lineItems={lineItems}
                    onItemChange={handleItemChange}
                    onAddItem={handleAddItem}
                    onRemoveItem={handleRemoveItem}
                    validationErrors={validationErrors}
                />
                <InvoicePreview
                    clientName={clientName}
                    invoiceDate={invoiceDate}
                    lineItems={lineItems}
                    subtotal={subtotal}
                    gst={gst}
                    total={total}
                />
            </div>
        </div>
    );
}
