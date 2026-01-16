/**
 * Serviço de Integração com Mercado Pago
 * Suporta: PIX, Cartão de Crédito, Boleto
 */

export interface MercadoPagoConfig {
  publicKey: string;
  accessToken: string;
  webhookUrl: string;
}

export interface PaymentItem {
  id: string;
  title: string;
  description: string;
  picture_url: string;
  category_id: string;
  quantity: number;
  unit_price: number;
}

export interface PaymentData {
  items: PaymentItem[];
  payer: {
    name: string;
    email: string;
    phone: string;
    identification: {
      type: string;
      number: string;
    };
  };
  back_urls: {
    success: string;
    failure: string;
    pending: string;
  };
  auto_return: string;
  notification_url: string;
  external_reference: string;
}

export interface MercadoPagoPreference {
  id: string;
  init_point: string;
  sandbox_init_point: string;
}

export interface MercadoPagoPayment {
  id: number;
  status: string;
  status_detail: string;
  currency_id: string;
  description: string;
  live_mode: boolean;
  created_at: string;
  date_approved: string | null;
  date_created: string;
  date_last_updated: string;
  date_of_expiration: string | null;
  money_release_date: string | null;
  operation_type: string;
  issuer_id: string | null;
  payment_method_id: string;
  payment_type_id: string;
  received_amount: number;
  transaction_amount: number;
  transaction_amount_refunded: number;
  coupon_amount: number;
  transaction_details: {
    payment_method_reference_id: string | null;
    net_received_amount: number;
    total_paid_amount: number;
    overpaid_amount: number;
    external_resource_url: string | null;
    installment_amount: number;
    financial_institution: string | null;
    bank_transfer_id: string | null;
    acquirer_reference: string | null;
  };
  fee_details: Array<{
    type: string;
    amount: number;
  }>;
  taxes_amount: number;
  shipping_amount: number;
  statement_descriptor: string | null;
  installments: number;
  card: {
    id: string | null;
    first_six_digits: string | null;
    last_four_digits: string;
    expiration_month: number | null;
    expiration_year: number | null;
    holder: {
      name: string | null;
      identification: {
        number: string | null;
        type: string | null;
      };
    };
  } | null;
  notification_url: string | null;
  refunds: Array<{
    id: number;
    payment_id: number;
    amount: number;
    status: string;
    created_at: string;
    reason: string | null;
    metadata: Record<string, any>;
    adjustment_amount: number | null;
  }>;
  processing_mode: string;
  merchant_account_id: string | null;
  acquirer: string | null;
  merchant_number: string | null;
  acquirer_reconciliation: Array<{
    batch_closing_date: string;
    amount: number;
  }>;
  metadata: Record<string, any>;
  order: {
    id: string;
    type: string;
  } | null;
  external_reference: string | null;
  platform_id: string | null;
  corporation_id: string | null;
  accounts: {
    from: string;
    to: string;
  } | null;
  tags: string[];
  brand_id: string | null;
  call_for_authorize_id: string | null;
  capture: boolean;
  customer_id: string | null;
  authorized_by: string | null;
  money_release_status: string | null;
  source_news_id: string | null;
}

class MercadoPagoService {
  private config: MercadoPagoConfig;
  private apiUrl = "https://api.mercadopago.com/v1";
  private sandboxUrl = "https://sandbox.mercadopago.com/v1";

  constructor(config: MercadoPagoConfig) {
    this.config = config;
  }

  /**
   * Criar preferência de pagamento (checkout)
   */
  async createPreference(paymentData: PaymentData): Promise<MercadoPagoPreference> {
    try {
      const response = await fetch(`${this.apiUrl}/checkout/preferences`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.accessToken}`,
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error(`Erro ao criar preferência: ${response.statusText}`);
      }

      const preference = await response.json();
      return preference;
    } catch (error) {
      console.error("Erro ao criar preferência Mercado Pago:", error);
      throw error;
    }
  }

  /**
   * Obter informações de pagamento
   */
  async getPayment(paymentId: string): Promise<MercadoPagoPayment> {
    try {
      const response = await fetch(`${this.apiUrl}/payments/${paymentId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${this.config.accessToken}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Erro ao obter pagamento: ${response.statusText}`);
      }

      const payment = await response.json();
      return payment;
    } catch (error) {
      console.error("Erro ao obter pagamento Mercado Pago:", error);
      throw error;
    }
  }

  /**
   * Reembolsar pagamento
   */
  async refundPayment(paymentId: string, amount?: number): Promise<any> {
    try {
      const body = amount ? { amount } : {};

      const response = await fetch(`${this.apiUrl}/payments/${paymentId}/refunds`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.accessToken}`,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Erro ao reembolsar: ${response.statusText}`);
      }

      const refund = await response.json();
      return refund;
    } catch (error) {
      console.error("Erro ao reembolsar pagamento Mercado Pago:", error);
      throw error;
    }
  }

  /**
   * Verificar status do pagamento
   */
  getPaymentStatus(payment: MercadoPagoPayment): string {
    const statusMap: Record<string, string> = {
      pending: "Pendente",
      approved: "Aprovado",
      authorized: "Autorizado",
      in_process: "Em Processamento",
      in_mediation: "Em Mediação",
      rejected: "Rejeitado",
      cancelled: "Cancelado",
      refunded: "Reembolsado",
      charged_back: "Contestado",
    };

    return statusMap[payment.status] || payment.status;
  }

  /**
   * Gerar link de pagamento PIX
   */
  async generatePixPayment(
    orderId: string,
    amount: number,
    description: string
  ): Promise<{
    qrCode: string;
    qrCodeUrl: string;
    externalReference: string;
  }> {
    try {
      const paymentData = {
        transaction_amount: amount,
        description: description,
        payment_method_id: "pix",
        payer: {
          email: "customer@example.com",
        },
        external_reference: orderId,
      };

      const response = await fetch(`${this.apiUrl}/payments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.accessToken}`,
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error(`Erro ao gerar PIX: ${response.statusText}`);
      }

      const payment = await response.json();

      return {
        qrCode: payment.point_of_interaction?.transaction_data?.qr_code || "",
        qrCodeUrl: payment.point_of_interaction?.transaction_data?.qr_code_url || "",
        externalReference: payment.external_reference,
      };
    } catch (error) {
      console.error("Erro ao gerar PIX Mercado Pago:", error);
      throw error;
    }
  }

  /**
   * Validar webhook
   */
  validateWebhook(signature: string, body: string): boolean {
    // Implementar validação de assinatura
    // Usar HMAC-SHA256 com a chave secreta
    return true;
  }
}

export default MercadoPagoService;
