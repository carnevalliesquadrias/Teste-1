import React, { useState, useEffect } from 'react';
import { X, Briefcase, User, Calendar, DollarSign, Package, Plus, Trash2, Search } from 'lucide-react';
import { useApp, Project, ProjectProduct } from '../contexts/AppContext';

interface ProjectModalProps {
  project?: Project | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { addProject, updateProject, clients, products } = useApp();
  const [formData, setFormData] = useState({
    client_id: '',
    title: '',
    description: '',
    status: 'orcamento' as Project['status'],
    type: 'orcamento' as Project['type'],
    budget: '',
    start_date: '',
    end_date: '',
    materials_cost: '',
    labor_cost: '',
    profit_margin: '20'
  });
  const [projectProducts, setProjectProducts] = useState<ProjectProduct[]>([]);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [productSearch, setProductSearch] = useState('');

  const statusOptions = [
    { value: 'orcamento', label: 'Orçamento' },
    { value: 'aprovado', label: 'Aprovado' },
    { value: 'em_producao', label: 'Em Produção' },
    { value: 'concluido', label: 'Concluído' },
    { value: 'entregue', label: 'Entregue' }
  ];

  const typeOptions = [
    { value: 'orcamento', label: 'Orçamento' },
    { value: 'venda', label: 'Venda' }
  ];

  useEffect(() => {
    if (project) {
      setFormData({
        client_id: project.client_id,
        title: project.title,
        description: project.description,
        status: project.status,
        type: project.type,
        budget: project.budget.toString(),
        start_date: project.start_date,
        end_date: project.end_date,
        materials_cost: project.materials_cost?.toString() || '',
        labor_cost: project.labor_cost?.toString() || '',
        profit_margin: project.profit_margin?.toString() || '20'
      });
      setProjectProducts(project.products || []);
    }
  }, [project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const projectData = {
      client_id: formData.client_id,
      title: formData.title,
      description: formData.description,
      status: formData.status,
      type: formData.type,
      budget: parseFloat(formData.budget),
      start_date: formData.start_date,
      end_date: formData.end_date,
      products: projectProducts,
      materials_cost: formData.materials_cost ? parseFloat(formData.materials_cost) : undefined,
      labor_cost: formData.labor_cost ? parseFloat(formData.labor_cost) : undefined,
      profit_margin: formData.profit_margin ? parseFloat(formData.profit_margin) : undefined
    };
    
    if (project) {
      updateProject(project.id, projectData);
    } else {
      addProject(projectData);
    }
    
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const addProductToProject = (productId: string, productName: string) => {
    const existingProduct = projectProducts.find(p => p.product_id === productId);
    
    if (existingProduct) {
      setProjectProducts(prev => prev.map(p => 
        p.product_id === productId 
          ? { ...p, quantity: p.quantity + 1, total_price: (p.quantity + 1) * p.unit_price }
          : p
      ));
    } else {
      const newProduct: ProjectProduct = {
        id: Date.now().toString(),
        product_id: productId,
        product_name: productName,
        quantity: 1,
        unit_price: 0,
        total_price: 0
      };
      setProjectProducts(prev => [...prev, newProduct]);
    }
    
    setShowProductSearch(false);
    setProductSearch('');
  };

  const updateProductQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeProduct(productId);
      return;
    }
    
    setProjectProducts(prev => prev.map(p => 
      p.product_id === productId 
        ? { ...p, quantity, total_price: quantity * p.unit_price }
        : p
    ));
  };

  const updateProductPrice = (productId: string, unitPrice: number) => {
    setProjectProducts(prev => prev.map(p => 
      p.product_id === productId 
        ? { ...p, unit_price: unitPrice, total_price: p.quantity * unitPrice }
        : p
    ));
  };

  const removeProduct = (productId: string) => {
    setProjectProducts(prev => prev.filter(p => p.product_id !== productId));
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    product.description.toLowerCase().includes(productSearch.toLowerCase())
  );

  const totalProductsValue = projectProducts.reduce((sum, p) => sum + p.total_price, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-t-xl">
          <h2 className="text-2xl font-bold">
            {project ? 'Editar Projeto' : 'Novo Projeto'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Dados Básicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="h-4 w-4 inline mr-2 text-amber-600" />
                Cliente
              </label>
              <select
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">Selecione um cliente</option>
                {clients.map(client => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Briefcase className="h-4 w-4 inline mr-2 text-amber-600" />
                Título do Projeto
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Ex: Cozinha Sob Medida"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Descreva o projeto..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                {typeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-2 text-amber-600" />
                Data de Início
              </label>
              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-2 text-amber-600" />
                Data de Entrega
              </label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Produtos */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Produtos do Projeto</h3>
              <button
                type="button"
                onClick={() => setShowProductSearch(true)}
                className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Adicionar Produto</span>
              </button>
            </div>

            <div className="space-y-3">
              {projectProducts.map((projectProduct) => (
                <div key={projectProduct.product_id} className="bg-white p-4 rounded-lg border">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                    <div>
                      <h4 className="font-medium text-gray-800">{projectProduct.product_name}</h4>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Quantidade:</label>
                      <input
                        type="number"
                        value={projectProduct.quantity}
                        onChange={(e) => updateProductQuantity(projectProduct.product_id, parseFloat(e.target.value))}
                        min="1"
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Preço Unitário (R$):</label>
                      <input
                        type="number"
                        value={projectProduct.unit_price}
                        onChange={(e) => updateProductPrice(projectProduct.product_id, parseFloat(e.target.value))}
                        min="0"
                        step="0.01"
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-green-600">
                        R$ {projectProduct.total_price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProduct(projectProduct.product_id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {projectProducts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Nenhum produto adicionado</p>
                <p className="text-sm">Clique em "Adicionar Produto" para começar</p>
              </div>
            )}

            {projectProducts.length > 0 && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-green-800">Total dos Produtos:</span>
                  <span className="font-bold text-green-800">R$ {totalProductsValue.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Orçamento e Custos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="h-4 w-4 inline mr-2 text-green-600" />
                Orçamento Total (R$)
              </label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="0,00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Margem de Lucro (%)
              </label>
              <input
                type="number"
                name="profit_margin"
                value={formData.profit_margin}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custo de Materiais (R$)
              </label>
              <input
                type="number"
                name="materials_cost"
                value={formData.materials_cost}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="0,00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custo de Mão de Obra (R$)
              </label>
              <input
                type="number"
                name="labor_cost"
                value={formData.labor_cost}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="0,00"
              />
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:from-amber-700 hover:to-orange-700 font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {project ? 'Atualizar' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>

      {/* Modal de Busca de Produtos */}
      {showProductSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Selecionar Produto</h3>
                <button
                  onClick={() => {
                    setShowProductSearch(false);
                    setProductSearch('');
                  }}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto p-4">
              <div className="space-y-2">
                {filteredProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => addProductToProject(product.id, product.name)}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-amber-50 hover:border-amber-300 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium text-gray-800">{product.name}</h4>
                      <p className="text-sm text-gray-600">{product.description}</p>
                      <p className="text-xs text-gray-500">Categoria: {product.category} | Unidade: {product.unit}</p>
                    </div>
                  </button>
                ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Nenhum produto encontrado</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectModal;