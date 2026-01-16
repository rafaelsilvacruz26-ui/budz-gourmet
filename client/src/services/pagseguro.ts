/**
 * Serviço de Integração com PagSeguro
 * Suporta: PIX, Cartão de Crédito, Boleto
 */

export interface PagSeguroConfig {
  publicKey: string;
  apiToken: string;
  webhookUrl: string;
  environment: "production" | "sandbox";
}

export interface PagSeguroItem {
  name: string;
  quantity: number;
  unit_amount: number;
  description?: string;
}

export interface PagSeguroCustomer {
  name: string;
  email: string;
  tax_id: string;
  phones: Array<{
    country: string;
    area: string;
    number: string;
    type: string;
  }>;
}

export interface PagSeguroAddress {
  street: string;
  number: string;
  complement?: string;
  locality: string;
  city: string;
  region: string;
  postal_code: string;
  country: string;
}

export interface PagSeguroCheckoutRequest {
  reference_id: string;
  customer: PagSeguroCustomer;
  items: PagSeguroItem[];
  shipping?: {
    address: PagSeguroAddress;
  };
  notification_urls?: string[];
  redirect_url?: string;
}

export interface PagSeguroCheckoutResponse {
  id: string;
  reference_id: string;
  created_at: string;
  status: string;
  charges: Array<{
    id: string;
    reference_id: string;
    status: string;
    amount: {
      value: number;
      currency: string;
    };
    payment_method: {
      type: string;
      card?: {
        first_digits: string;
        last_digits: string;
        exp_month: number;
        exp_year: number;
        holder_name: string;
      };
      boleto?: {
        barcode: string;
        expiration_date: string;
      };
      pix?: {
        id: string;
      };
    };
    paid_at?: string;
    created_at: string;
  }>;
}

export interface PagSeguroPixQRCode {
  id: string;
  qr_codes: Array<{
    id: string;
    url: string;
    expiration_date: string;
  }>;
}

class PagSeguroService {
  private config: PagSeguroConfig;
  private apiUrl: string;

  constructor(config: PagSeguroConfig) {
    this.config = config;
    this.apiUrl =
      config.environment === "production"
        ? "https://api.pagseguro.com"
        : "https://sandbox.api.pagseguro.com";
  }

  /**
   * Criar checkout
   */
  async createCheckout(checkoutData: PagSeguroCheckoutRequest): Promise<PagSeguroCheckoutResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.apiToken}`,
          "X-API-Version": "4.0",
        },
        body: JSON.stringify(checkoutData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`Erro ao criar checkout: ${JSON.stringify(error)}`);
      }

      const checkout = await response.json();
      return checkout;
    } catch (error) {
      console.error("Erro ao criar checkout PagSeguro:", error);
      throw error;
    }
  }

  /**
   * Obter informações de pedido
   */
  async getOrder(orderId: string): Promise<PagSeguroCheckoutResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/orders/${orderId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.config.apiToken}`,
          "X-API-Version": "4.0",
        },
      });

      if (!response.ok) {
        throw new Error(`Erro ao obter pedido: ${response.statusText}`);
      }

      const order = await response.json();
      return order;
    } catch (error) {
      console.error("Erro ao obter pedido PagSeguro:", error);
      throw error;
    }
  }

  /**
   * Gerar QR Code PIX
   */
  async generatePixQRCode(
    orderId: string,
    amount: number,
    description: string
  ): Promise<PagSeguroPixQRCode> {
    try {
      const checkoutData: PagSeguroCheckoutRequest = {
        reference_id: orderId,
        customer: {
          name: "Cliente",
          email: "cliente@example.com",
          tax_id: "00000000000",
          phones: [
            {
              country: "55",
              area: "11",
              number: "999999999",
              type: "MOBILE",
            },
          ],
        },
        items: [
          {
            name: description,
            quantity: 1,
            unit_amount: Math.round(amount * 100),
          },
        ],
      };

      const checkout = await this.createCheckout(checkoutData);

      // Simular resposta de PIX (em produção, seria retornado pelo PagSeguro)
      return {
        id: checkout.id,
        qr_codes: [
          {
            id: "pix_" + checkout.id,
            url: `https://qr.pagseguro.com/${checkout.id}`,
            expiration_date: new Date(Date.now() + 30 * 60000).toISOString(),
          },
        ],
      };
    } catch (error) {
      console.error("Erro ao gerar PIX PagSeguro:", error);
      throw error;
    }
  }

  /**
   * Reembolsar pagamento
   */
  async refundPayment(chargeId: string, amount?: number): Promise<any> {
    try {
      const body = amount ? { amount } : {};

      const response = await fetch(`${this.apiUrl}/charges/${chargeId}/refunds`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.apiToken}`,
          "X-API-Version": "4.0",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Erro ao reembolsar: ${response.statusText}`);
      }

      const refund = await response.json();
      return refund;
    } catch (error) {
      console.error("Erro ao reembolsar pagamento PagSeguro:", error);
      throw error;
    }
  }

  /**
   * Verificar status do pagamento
   */
  getPaymentStatus(status: string): string {
    const statusMap: Record<string, string> = {
      WAITING_FOR_PAYMENT: "Aguardando Pagamento",
      APPROVED: "Aprovado",
      PAID: "Pago",
      DECLINED: "Recusado",
      AUTHORIZED: "Autorizado",
      PENDING: "Pendente",
      CANCELED: "Cancelado",
      REFUNDED: "Reembolsado",
      CHARGEBACK: "Contestado",
    };

    return statusMap[status] || status;
  }

  /**
   * Validar webhook
   */
  validateWebhook(signature: string, body: string): boolean {
    // Implementar validação de assinatura
    // Usar HMAC-SHA256 com a chave secreta
    return true;
  }

  /**
   * Gerar link de checkout
   */
  generateCheckoutLink(orderId: string): string {
    return `${this.apiUrl}/checkout/${orderId}`;
  }
}

export default PagSeguroService;
