import jsPDF from 'jspdf';
import { Project, Client } from '../contexts/AppContext';
import { COMPANY_INFO, PAYMENT_OPTIONS } from '../config/company';

export const generateQuotePDF = async (project: Project, client: Client) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  
  let yPosition = margin;

  // Função para adicionar texto com quebra de linha automática
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize = 10) => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);
    return y + (lines.length * fontSize * 0.5);
  };

  // Adicionar logo da empresa
  try {
    const logoImg = new Image();
    logoImg.src = '/carnevalli-logo.png';
    await new Promise((resolve, reject) => {
      logoImg.onload = () => {
        // Adicionar logo no cabeçalho
        doc.addImage(logoImg, 'PNG', margin, yPosition, 30, 15);
        resolve(true);
      };
      logoImg.onerror = () => resolve(false); // Continua sem logo se falhar
    });
  } catch (error) {
    console.log('Não foi possível carregar o logo');
  }

  yPosition += 20;

  // Cabeçalho - Data e número do orçamento
  doc.setFontSize(12);
  doc.text(new Date().toLocaleDateString('pt-BR'), margin, yPosition);
  doc.text(`Orçamento ${project.number}`, pageWidth - margin - 40, yPosition);
  yPosition += 20;

  // Informações da empresa
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(COMPANY_INFO.name, margin, yPosition);
  yPosition += 8;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`${COMPANY_INFO.address.street} - ${COMPANY_INFO.address.neighborhood}`, margin, yPosition);
  yPosition += 5;
  doc.text(`${COMPANY_INFO.address.city} - ${COMPANY_INFO.address.state} - CEP: ${COMPANY_INFO.address.zipCode}`, margin, yPosition);
  yPosition += 5;
  
  // Contato da empresa no lado direito
  doc.text(COMPANY_INFO.contact.phone, pageWidth - margin - 40, yPosition - 10);
  doc.text(COMPANY_INFO.contact.email, pageWidth - margin - 60, yPosition - 5);
  
  // CNPJ e IE
  yPosition += 5;
  doc.text(`CNPJ: ${COMPANY_INFO.cnpj} IE: ${COMPANY_INFO.ie}`, margin, yPosition);
  yPosition += 20;

  // Informações do cliente
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(client.name, margin, yPosition);
  
  // Contato do cliente no lado direito
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(client.mobile, pageWidth - margin - 40, yPosition);
  yPosition += 6;
  doc.text(client.email, pageWidth - margin - 60, yPosition);
  
  // Validade da proposta
  doc.text('Validade da proposta', pageWidth - margin - 35, yPosition + 6);
  const validityDate = new Date();
  validityDate.setDate(validityDate.getDate() + 30);
  doc.text(validityDate.toLocaleDateString('pt-BR'), pageWidth - margin - 20, yPosition + 12);
  
  yPosition += 8;
  
  // Endereço do cliente
  const clientAddress = `${client.address.streetType} ${client.address.street} - ${client.address.neighborhood} - ${client.address.city} - ${client.address.state} - CEP: ${client.address.zipCode}`;
  yPosition = addWrappedText(clientAddress, margin, yPosition, contentWidth * 0.6);
  yPosition += 15;

  // Cabeçalho da tabela
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  
  // Linha de cabeçalho
  doc.rect(margin, yPosition, contentWidth, 8);
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPosition, contentWidth, 8, 'F');
  
  doc.text('Qt.', margin + 2, yPosition + 6);
  doc.text('Produto/Serviço', margin + 20, yPosition + 6);
  doc.text('Detalhe do item', margin + 70, yPosition + 6);
  doc.text('Valor unitário', margin + 120, yPosition + 6);
  doc.text('Subtotal', margin + 155, yPosition + 6);
  yPosition += 12;

  // Items da tabela
  doc.setFont('helvetica', 'normal');
  let total = 0;
  
  project.products?.forEach((product) => {
    const itemHeight = 15;
    
    // Verificar se precisa de nova página
    if (yPosition + itemHeight > doc.internal.pageSize.height - 40) {
      doc.addPage();
      yPosition = margin;
    }
    
    doc.text(product.quantity.toString(), margin + 2, yPosition + 5);
    doc.text(product.product_name, margin + 20, yPosition + 5);
    
    // Adicionar descrição detalhada baseada no tipo de produto
    let description = 'Produto sob medida';
    if (product.product_name.includes('Janela')) {
      description = 'Janela em alumínio branco com vidro temperado, instalação inclusa';
    } else if (product.product_name.includes('Porta')) {
      description = 'Porta sob medida com ferragens incluídas, instalação inclusa';
    } else if (product.product_name.includes('Portão')) {
      description = 'Portão em alumínio com sistema de abertura, instalação inclusa';
    }
    yPosition = addWrappedText(description, margin + 70, yPosition + 5, 45, 9);
    
    doc.text(`R$ ${product.unit_price.toFixed(2)}`, margin + 120, yPosition);
    doc.text(`R$ ${product.total_price.toFixed(2)}`, margin + 155, yPosition);
    
    total += product.total_price;
    yPosition += itemHeight;
  });

  // Total
  yPosition += 10;
  doc.setFont('helvetica', 'bold');
  doc.text('Total Bruto', margin + 120, yPosition);
  doc.text(`R$ ${total.toFixed(2)}`, margin + 155, yPosition);
  yPosition += 20;

  // Formas de pagamento
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Forma de pagamento:', margin, yPosition);
  yPosition += 8;
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  
  PAYMENT_OPTIONS.forEach((option) => {
    const discountAmount = total * (option.discount / 100);
    const finalAmount = total - discountAmount;
    
    let paymentText = '';
    if (option.discount > 0) {
      paymentText = `${option.description} com desconto de ${option.discount}% (Desconto: R$${discountAmount.toFixed(2)} / Valor final: R$${finalAmount.toFixed(2)});`;
    } else {
      const installmentValue = finalAmount / 4;
      paymentText = `${option.description} (Sem descontos - Valor final: R$${finalAmount.toFixed(2)} - Parcelas de R$${installmentValue.toFixed(2)});`;
    }
    
    yPosition = addWrappedText(paymentText, margin, yPosition, contentWidth);
    yPosition += 3;
  });

  // Adicionar valor líquido sugerido (com maior desconto)
  yPosition += 5;
  const bestOption = PAYMENT_OPTIONS.reduce((prev, current) => 
    (prev.discount > current.discount) ? prev : current
  );
  const bestDiscount = total * (bestOption.discount / 100);
  const bestFinalAmount = total - bestDiscount;
  
  doc.setFont('helvetica', 'bold');
  doc.text('Valor líquido sugerido:', margin + 120, yPosition);
  doc.text(`R$ ${bestFinalAmount.toFixed(2)}`, margin + 155, yPosition);
  doc.setFont('helvetica', 'normal');
  yPosition += 8;
  doc.text(`(${bestOption.method} com ${bestOption.discount}% desconto)`, margin + 120, yPosition);

  // Rodapé
  const pageCount = doc.internal.getNumberOfPages();
  yPosition = doc.internal.pageSize.height - 20;
  doc.setFontSize(8);
  doc.text(`Página 1 de ${pageCount}`, pageWidth - margin - 20, yPosition);

  // Salvar o PDF
  const fileName = `Orcamento_${project.number}_${client.name.replace(/\s+/g, '_')}.pdf`;
  doc.save(fileName);
};