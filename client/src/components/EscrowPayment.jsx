import React from 'react';

export default function EscrowPayment({ amount, onPay }) {
  return (
    <div className="border p-4 rounded-lg bg-green-50">
      <h3 className="font-bold text-lg mb-2">Secure Escrow Payment</h3>
      <p className="mb-4">Amount to lock: ₹{amount}</p>
      <button onClick={onPay} className="bg-green-600 text-white px-4 py-2 rounded">Pay to Escrow</button>
    </div>
  );
}