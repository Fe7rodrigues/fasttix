// Banco de dados em memória para demonstração do Back-end

export const db = {
  batches: [
    { id: 'batch-1', eventId: 'evt-101', name: 'Lote 1 - Pista', price: 150.00, availableQuantity: 50 },
    { id: 'batch-2', eventId: 'evt-101', name: 'Lote 1 - Área VIP', price: 350.00, availableQuantity: 10 },
    { id: 'batch-3', eventId: 'evt-101', name: 'Lote Promocional', price: 90.00, availableQuantity: 0 },
  ],
  coupons: [
    { code: 'FAST10', discountPercentage: 10, isActive: true },
    { code: 'VIP20', discountPercentage: 20, isActive: false }, // Cupom inativo para teste de erro
  ]
};