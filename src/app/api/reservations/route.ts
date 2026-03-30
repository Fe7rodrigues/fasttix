import { NextResponse } from 'next/server';
import { db } from '@/data/database';

interface ReservationRequest {
  items: Array<{
    batchId: string;
    quantity: number;
  }>;
  couponCode?: string;
}

export async function POST(request: Request) {
  try {
    // 1. Parse do Payload recebido do Front-end
    const body: ReservationRequest = await request.json();

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { message: 'O carrinho não pode estar vazio.', statusCode: 400 },
        { status: 400 }
      );
    }

    let subtotal = 0;
    const reservedItems = [];

    // 2. Validação de Estoque e Cálculo Seguro de Preços
    for (const item of body.items) {
      // Busca o lote real no "Banco de Dados"
      const batchRecord = db.batches.find((b) => b.id === item.batchId);

      if (!batchRecord) {
        return NextResponse.json(
          { message: `Lote não encontrado: ${item.batchId}`, statusCode: 404 },
          { status: 404 }
        );
      }

      if (batchRecord.availableQuantity < item.quantity) {
        return NextResponse.json(
          { message: `Estoque insuficiente para o ingresso: ${batchRecord.name}`, statusCode: 409 },
          { status: 409 } // 409 Conflict
        );
      }

      // Calcula usando o preço do banco de dados, ignorando qualquer preço enviado pelo cliente
      subtotal += batchRecord.price * item.quantity;
      reservedItems.push({
        batchId: batchRecord.id,
        name: batchRecord.name,
        quantity: item.quantity,
        unitPrice: batchRecord.price
      });
    }

    // 3. Validação de Cupom
    let discountAmount = 0;
    if (body.couponCode) {
      const couponRecord = db.coupons.find((c) => c.code === body.couponCode);
      
      if (!couponRecord || !couponRecord.isActive) {
        return NextResponse.json(
          { message: 'Cupom inválido ou inativo.', statusCode: 400 },
          { status: 400 }
        );
      }
      
      discountAmount = (subtotal * couponRecord.discountPercentage) / 100;
    }

    const finalTotal = subtotal - discountAmount;

    // 4. Efetivação da Reserva (Cart Lock)
    // Em um cenário real, aqui abriríamos uma transação no banco (ACID) para subtrair o availableQuantity.
    
    const reservationId = crypto.randomUUID();
    
    // O servidor define o tempo de expiração (Ex: Agora + 10 minutos)
    const expiresAtMs = Date.now() + (10 * 60 * 1000); 

    // 5. Retorno de Sucesso (201 Created)
    return NextResponse.json(
      {
        reservationId,
        status: 'RESERVED',
        expiresAt: expiresAtMs,
        financials: {
          subtotal,
          discountAmount,
          finalTotal
        },
        items: reservedItems
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Erro interno na API de reservas:', error);
    return NextResponse.json(
      { message: 'Erro interno no servidor.', statusCode: 500 },
      { status: 500 }
    );
  }
}