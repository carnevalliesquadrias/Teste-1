export const COMPANY_INFO = {
  name: 'CARNEVALLI ESQUADRIAS LTDA',
  cnpj: '88.235.288/0001-24',
  ie: '0850011930',
  address: {
    street: 'BUARQUE DE MACEDO, 2735 - PAVILHAO',
    neighborhood: 'CENTRO',
    city: 'Nova Prata',
    state: 'RS',
    zipCode: '95320-000'
  },
  contact: {
    phone: '(54) 3242-2072',
    email: 'carnevalli.esquadrias@gmail.com'
  },
  logo: '/carnevalli-logo.png'
};

export const PAYMENT_OPTIONS = [
  {
    method: 'Dinheiro/PIX',
    discount: 5,
    description: 'Pagamento em dinheiro ou PIX'
  },
  {
    method: 'Débito/Boleto',
    discount: 3,
    description: 'Pagamento no Débito ou boleto único'
  },
  {
    method: 'Crédito parcelado',
    discount: 0,
    description: 'Pagamento no crédito à prazo em até 1+3x'
  }
];