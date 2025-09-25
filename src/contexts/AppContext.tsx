import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Client {
  id: string;
  name: string;
  type: 'pf' | 'pj'; // Pessoa Física ou Jurídica
  cpf?: string;
  cnpj?: string;
  email: string;
  phone: string;
  mobile: string;
  address: {
    country: string;
    state: string;
    city: string;
    zipCode: string;
    neighborhood: string;
    streetType: string;
    street: string;
  };
  created_at: string;
  total_projects?: number;
  total_value?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  components: ProductComponent[];
  created_at: string;
}

export interface ProductComponent {
  material_id: string;
  material_name: string;
  quantity: number;
  unit: string;
}

export interface Material {
  id: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  current_stock: number;
  min_stock: number;
  current_price: number;
  price_history: PriceHistory[];
  created_at: string;
}

export interface PriceHistory {
  date: string;
  price: number;
  supplier?: string;
}

export interface ProjectProduct {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Project {
  id: string;
  number: number;
  client_id: string;
  client_name?: string;
  title: string;
  description: string;
  status: 'orcamento' | 'aprovado' | 'em_producao' | 'concluido' | 'entregue';
  type: 'orcamento' | 'venda';
  products: ProjectProduct[];
  budget: number;
  start_date: string;
  end_date: string;
  created_at: string;
  materials_cost?: number;
  labor_cost?: number;
  profit_margin?: number;
  payment_terms?: PaymentTerms;
}

export interface PaymentTerms {
  installments: number;
  payment_method: 'dinheiro' | 'pix' | 'cartao_credito' | 'cartao_debito' | 'boleto' | 'transferencia';
  discount_percentage: number;
  installment_value?: number;
  total_with_discount?: number;
}

export interface Transaction {
  id: string;
  project_id?: string;
  project_title?: string;
  type: 'entrada' | 'saida';
  category: string;
  description: string;
  amount: number;
  date: string;
  created_at: string;
}

export interface StockMovement {
  id: string;
  material_id: string;
  material_name: string;
  type: 'entrada' | 'saida';
  quantity: number;
  unit_price?: number;
  total_value?: number;
  project_id?: string;
  project_title?: string;
  date: string;
  created_at: string;
}

interface AppContextType {
  clients: Client[];
  projects: Project[];
  transactions: Transaction[];
  products: Product[];
  materials: Material[];
  stockMovements: StockMovement[];
  addClient: (client: Omit<Client, 'id' | 'created_at'>) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  addProject: (project: Omit<Project, 'id' | 'created_at' | 'number'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'created_at'>) => void;
  addProduct: (product: Omit<Product, 'id' | 'created_at'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addMaterial: (material: Omit<Material, 'id' | 'created_at'>) => void;
  updateMaterial: (id: string, material: Partial<Material>) => void;
  deleteMaterial: (id: string) => void;
  addStockMovement: (movement: Omit<StockMovement, 'id' | 'created_at'>) => void;
  processProjectStockMovement: (projectId: string, products: ProjectProduct[]) => void;
  getDashboardStats: () => {
    totalClients: number;
    activeProjects: number;
    monthlyRevenue: number;
    pendingPayments: number;
    lowStockItems: number;
    recentActivity: any[];
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);

  // Carregar dados iniciais simulados
  useEffect(() => {
    // Materiais de exemplo para esquadrias
    setMaterials([
      {
        id: '1',
        name: 'Perfil de Alumínio 50x25mm',
        description: 'Perfil de alumínio branco para janelas',
        category: 'Alumínio',
        unit: 'M',
        current_stock: 500,
        min_stock: 100,
        current_price: 15.80,
        price_history: [
          { date: '2024-09-01', price: 14.50 },
          { date: '2024-09-15', price: 15.80 }
        ],
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '2',
        name: 'Vidro Temperado 6mm',
        description: 'Vidro temperado transparente 6mm',
        category: 'Vidros',
        unit: 'M²',
        current_stock: 80,
        min_stock: 20,
        current_price: 45.90,
        price_history: [
          { date: '2024-09-01', price: 42.00 },
          { date: '2024-09-15', price: 45.90 }
        ],
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '3',
        name: 'Fechadura Externa Tetra',
        description: 'Fechadura para portas externas com 3 pontos',
        category: 'Ferragens',
        unit: 'UN',
        current_stock: 25,
        min_stock: 5,
        current_price: 185.50,
        price_history: [
          { date: '2024-09-01', price: 175.00 },
          { date: '2024-09-15', price: 185.50 }
        ],
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '4',
        name: 'Madeira Angelim 3x12cm',
        description: 'Viga de madeira angelim tratada',
        category: 'Madeira',
        unit: 'M',
        current_stock: 120,
        min_stock: 30,
        current_price: 28.90,
        price_history: [
          { date: '2024-09-01', price: 26.50 },
          { date: '2024-09-15', price: 28.90 }
        ],
        created_at: '2024-09-01T10:00:00Z'
      }
    ]);

    // Produtos de exemplo para esquadrias
    setProducts([
      {
        id: '1',
        name: 'Janela de Correr 1,20x1,20m',
        description: 'Janela de correr em alumínio branco com vidro temperado',
        category: 'Janelas',
        unit: 'UN',
        components: [
          { material_id: '1', material_name: 'Perfil de Alumínio 50x25mm', quantity: 6.8, unit: 'M' },
          { material_id: '2', material_name: 'Vidro Temperado 6mm', quantity: 1.44, unit: 'M²' }
        ],
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '2',
        name: 'Porta de Entrada 0,80x2,10m',
        description: 'Porta de entrada em madeira angelim com fechadura externa',
        category: 'Portas',
        unit: 'UN',
        components: [
          { material_id: '4', material_name: 'Madeira Angelim 3x12cm', quantity: 8.5, unit: 'M' },
          { material_id: '3', material_name: 'Fechadura Externa Tetra', quantity: 1, unit: 'UN' }
        ],
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '3',
        name: 'Portão de Garagem 3,00x2,20m',
        description: 'Portão de garagem em alumínio com abertura lateral',
        category: 'Portões',
        unit: 'UN',
        components: [
          { material_id: '1', material_name: 'Perfil de Alumínio 50x25mm', quantity: 25.2, unit: 'M' }
        ],
        created_at: '2024-09-01T10:00:00Z'
      }
    ]);

    // Clientes de exemplo da região de Nova Prata
    setClients([
      {
        id: '1',
        name: 'Maria dos Santos',
        type: 'pf',
        cpf: '123.456.789-00',
        email: 'maria.santos@email.com',
        phone: '(54) 3242-1234',
        mobile: '(54) 99876-5432',
        address: {
          country: 'Brasil',
          state: 'RS',
          city: 'Nova Prata',
          zipCode: '95320-000',
          neighborhood: 'Centro',
          streetType: 'Rua',
          street: 'Coronel Flores, 456'
        },
        created_at: '2024-08-15T10:00:00Z',
        total_projects: 2,
        total_value: 15800
      },
      {
        id: '2',
        name: 'Construtora Prata Verde Ltda',
        type: 'pj',
        cnpj: '12.345.678/0001-90',
        email: 'contato@prataverde.com.br',
        phone: '(54) 3242-5678',
        mobile: '(54) 99123-4567',
        address: {
          country: 'Brasil',
          state: 'RS',
          city: 'Nova Prata',
          zipCode: '95320-200',
          neighborhood: 'Industrial',
          streetType: 'Avenida',
          street: 'das Indústrias, 1200'
        },
        created_at: '2024-07-20T10:00:00Z',
        total_projects: 1,
        total_value: 35000
      }
    ]);

    // Projetos de exemplo para Carnevalli Esquadrias
    setProjects([
      {
        id: '1',
        number: 2401,
        client_id: '1',
        client_name: 'Maria dos Santos',
        title: 'Janelas da Residência',
        description: 'Troca das janelas da casa - 4 janelas de correr e 2 basculantes',
        status: 'concluido',
        type: 'venda',
        products: [
          {
            id: '1',
            product_id: '1',
            product_name: 'Janela de Correr 1,20x1,20m',
            quantity: 4,
            unit_price: 850.00,
            total_price: 3400.00
          }
        ],
        budget: 7800,
        start_date: '2024-09-01',
        end_date: '2024-09-15',
        created_at: '2024-08-20T09:00:00Z',
        materials_cost: 4200,
        labor_cost: 1800,
        profit_margin: 23,
        payment_terms: {
          installments: 3,
          payment_method: 'pix',
          discount_percentage: 5,
          installment_value: 2466.67,
          total_with_discount: 7410
        }
      },
      {
        id: '2',
        number: 2402,
        client_id: '2',
        client_name: 'Construtora Prata Verde Ltda',
        title: 'Esquadrias do Condomínio Residencial',
        description: 'Fornecimento e instalação de 24 janelas e 12 portas para condomínio residencial',
        status: 'em_producao',
        type: 'venda',
        products: [
          {
            id: '1',
            product_id: '1',
            product_name: 'Janela de Correr 1,20x1,20m',
            quantity: 24,
            unit_price: 780.00,
            total_price: 18720.00
          },
          {
            id: '2',
            product_id: '2',
            product_name: 'Porta de Entrada 0,80x2,10m',
            quantity: 12,
            unit_price: 1350.00,
            total_price: 16200.00
          }
        ],
        budget: 35000,
        start_date: '2024-09-10',
        end_date: '2024-10-20',
        created_at: '2024-09-05T14:00:00Z',
        materials_cost: 22000,
        labor_cost: 8000,
        profit_margin: 14,
        payment_terms: {
          installments: 4,
          payment_method: 'boleto',
          discount_percentage: 3,
          installment_value: 8487.50,
          total_with_discount: 33950
        }
      },
      {
        id: '3',
        number: 2403,
        client_id: '1',
        client_name: 'Maria dos Santos',
        title: 'Portão da Garagem',
        description: 'Orçamento para portão de garagem em alumínio com abertura lateral',
        status: 'orcamento',
        type: 'orcamento',
        products: [
          {
            id: '1',
            product_id: '3',
            product_name: 'Portão de Garagem 3,00x2,20m',
            quantity: 1,
            unit_price: 2800.00,
            total_price: 2800.00
          }
        ],
        budget: 3200,
        start_date: '2024-10-01',
        end_date: '2024-10-10',
        created_at: '2024-09-20T10:30:00Z',
        materials_cost: 1800,
        labor_cost: 800,
        profit_margin: 19
      }
    ]);

    // Transações de exemplo
    setTransactions([
      {
        id: '1',
        project_id: '1',
        project_title: 'Janelas da Residência',
        type: 'entrada',
        category: 'Sinal',
        description: 'Sinal do projeto #2401 - Maria dos Santos',
        amount: 3900,
        date: '2024-09-01',
        created_at: '2024-09-01T10:00:00Z'
      },
      {
        id: '2',
        project_id: '1',
        project_title: 'Janelas da Residência',
        type: 'entrada',
        category: 'Pagamento Final',
        description: 'Pagamento final do projeto #2401 - Maria dos Santos',
        amount: 3510,
        date: '2024-09-15',
        created_at: '2024-09-15T16:30:00Z'
      },
      {
        id: '3',
        project_id: '2',
        project_title: 'Esquadrias do Condomínio Residencial',
        type: 'entrada',
        category: 'Sinal',
        description: 'Sinal do projeto #2402 - Construtora Prata Verde',
        amount: 17500,
        date: '2024-09-10',
        created_at: '2024-09-10T14:20:00Z'
      },
      {
        id: '4',
        type: 'saida',
        category: 'Compra de Material',
        description: 'Compra de perfis de alumínio - Fornecedor Aluplast',
        amount: 2850,
        date: '2024-09-18',
        created_at: '2024-09-18T09:15:00Z'
      }
    ]);
  }, []);

  const addClient = (clientData: Omit<Client, 'id' | 'created_at'>) => {
    const newClient: Client = {
      ...clientData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      total_projects: 0,
      total_value: 0
    };
    setClients(prev => [...prev, newClient]);
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(prev => prev.map(client => 
      client.id === id ? { ...client, ...updates } : client
    ));
  };

  const deleteClient = (id: string) => {
    setClients(prev => prev.filter(client => client.id !== id));
    setProjects(prev => prev.filter(project => project.client_id !== id));
  };

  const addProject = (projectData: Omit<Project, 'id' | 'created_at' | 'number'>) => {
    const client = clients.find(c => c.id === projectData.client_id);
    const projectNumber = Math.max(...projects.map(p => p.number), 0) + 1;
    
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      number: projectNumber,
      created_at: new Date().toISOString(),
      client_name: client?.name || ''
    };
    
    setProjects(prev => [...prev, newProject]);
    
    // Só adiciona transação se for uma venda aprovada
    if (projectData.type === 'venda' && projectData.status !== 'orcamento') {
      const signalAmount = projectData.budget * 0.5;
      addTransaction({
        project_id: newProject.id,
        project_title: projectData.title,
        type: 'entrada',
        category: 'Sinal',
        description: `Sinal do projeto #${projectNumber} - ${projectData.title}`,
        amount: signalAmount,
        date: new Date().toISOString().split('T')[0]
      });
    }
    
    // Processa movimentação de estoque
    if (projectData.products && projectData.products.length > 0) {
      processProjectStockMovement(newProject.id, projectData.products);
    }
    
    // Atualiza estatísticas do cliente
    updateClient(projectData.client_id, {
      total_projects: (client?.total_projects || 0) + 1,
      total_value: (client?.total_value || 0) + projectData.budget
    });
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    const project = projects.find(p => p.id === id);
    setProjects(prev => prev.map(project => 
      project.id === id ? { ...project, ...updates } : project
    ));
    
    // Se o status mudou para 'concluido', adiciona a transação final automaticamente
    if (updates.status === 'concluido' && project && project.status !== 'concluido') {
      const remainingAmount = project.budget * 0.5;
      addTransaction({
        project_id: id,
        project_title: project.title,
        type: 'entrada',
        category: 'Pagamento Final',
        description: `Pagamento final - Projeto #${project.number}`,
        amount: remainingAmount,
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
    setTransactions(prev => prev.filter(transaction => transaction.project_id !== id));
    setStockMovements(prev => prev.filter(movement => movement.project_id !== id));
  };

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'created_at'>) => {
    const newTransaction: Transaction = {
      ...transactionData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const addProduct = (productData: Omit<Product, 'id' | 'created_at'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const addMaterial = (materialData: Omit<Material, 'id' | 'created_at'>) => {
    const newMaterial: Material = {
      ...materialData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    setMaterials(prev => [...prev, newMaterial]);
  };

  const updateMaterial = (id: string, updates: Partial<Material>) => {
    setMaterials(prev => prev.map(material => 
      material.id === id ? { ...material, ...updates } : material
    ));
  };

  const deleteMaterial = (id: string) => {
    setMaterials(prev => prev.filter(material => material.id !== id));
  };

  const addStockMovement = (movementData: Omit<StockMovement, 'id' | 'created_at'>) => {
    const newMovement: StockMovement = {
      ...movementData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    setStockMovements(prev => [...prev, newMovement]);

    // Atualiza o estoque do material
    setMaterials(prev => prev.map(material => {
      if (material.id === movementData.material_id) {
        const newStock = movementData.type === 'entrada' 
          ? material.current_stock + movementData.quantity
          : material.current_stock - movementData.quantity;
        
        return { ...material, current_stock: Math.max(0, newStock) };
      }
      return material;
    }));
  };

  const processProjectStockMovement = (projectId: string, projectProducts: ProjectProduct[]) => {
    const project = projects.find(p => p.id === projectId);
    
    projectProducts.forEach(projectProduct => {
      const product = products.find(p => p.id === projectProduct.product_id);
      if (product) {
        product.components.forEach(component => {
          const totalQuantityNeeded = component.quantity * projectProduct.quantity;
          
          addStockMovement({
            material_id: component.material_id,
            material_name: component.material_name,
            type: 'saida',
            quantity: totalQuantityNeeded,
            project_id: projectId,
            project_title: project?.title,
            date: new Date().toISOString().split('T')[0]
          });
        });
      }
    });
  };

  const getDashboardStats = () => {
    const totalClients = clients.length;
    const activeProjects = projects.filter(p => 
      p.status === 'em_producao' || p.status === 'aprovado'
    ).length;
    
    const currentMonth = new Date().getMonth();
    const monthlyRevenue = transactions
      .filter(t => 
        t.type === 'entrada' && 
        new Date(t.date).getMonth() === currentMonth
      )
      .reduce((sum, t) => sum + t.amount, 0);
    
    const pendingPayments = projects
      .filter(p => p.status === 'concluido' || p.status === 'entregue')
      .reduce((sum, p) => sum + (p.budget * 0.5), 0);
    
    const lowStockItems = materials.filter(m => m.current_stock <= m.min_stock).length;
    
    const recentActivity = [
      ...projects.slice(-3).map(p => ({
        type: 'project',
        message: `Novo projeto #${p.number}: ${p.title}`,
        date: p.created_at
      })),
      ...transactions.slice(-3).map(t => ({
        type: 'transaction',
        message: `${t.type === 'entrada' ? 'Recebimento' : 'Pagamento'}: R$ ${t.amount.toLocaleString()}`,
        date: t.created_at
      }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

    return {
      totalClients,
      activeProjects,
      monthlyRevenue,
      pendingPayments,
      lowStockItems,
      recentActivity
    };
  };

  return (
    <AppContext.Provider value={{
      clients,
      projects,
      transactions,
      products,
      materials,
      stockMovements,
      addClient,
      updateClient,
      deleteClient,
      addProject,
      updateProject,
      deleteProject,
      addTransaction,
      addProduct,
      updateProduct,
      deleteProduct,
      addMaterial,
      updateMaterial,
      deleteMaterial,
      addStockMovement,
      processProjectStockMovement,
      getDashboardStats
    }}>
      {children}
    </AppContext.Provider>
  );
};