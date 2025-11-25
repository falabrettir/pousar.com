import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Smartphone, Banknote, CheckCircle } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { obterAeroportoPorId, obterCompanhiaPorId } from '../utils/mockData';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { carrinhoItems, finalizarCompra } = useTravel();
  const [paymentMethod, setPaymentMethod] = useState<'cartao' | 'pix'>('cartao');
  const [cartaoData, setCartaoData] = useState({
    numero: '',
    titular: '',
    validade: '',
    cvv: '',
  });
  const [processando, setProcessando] = useState(false);
  const [compraRealizada, setCompraRealizada] = useState(false);
  const [numeroConfirmacao, setNumeroConfirmacao] = useState('');
  const [compraItens, setCompraItens] = useState(carrinhoItems || []);

  // Armazenar os itens quando a compra for realizada
  useEffect(() => {
    if (compraRealizada && compraItens.length > 0) {
      // Manter os dados mesmo se carrinho esvaziar
      return;
    }
    setCompraItens(carrinhoItems || []);
  }, [carrinhoItems, compraRealizada, compraItens]);

  if (!compraRealizada && (!carrinhoItems || carrinhoItems.length === 0)) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-6 font-medium"
          >
            <ChevronLeft size={20} />
            Voltar
          </button>
          <div className="bg-white rounded-xl p-8 text-center border-2 border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Carrinho vazio</h2>
            <p className="text-gray-600 mb-6">Adicione voos ao carrinho para continuar com o checkout.</p>
            <button
              onClick={() => navigate('/busca')}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-6 rounded-lg"
            >
              Buscar Voos
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalAmount = carrinhoItems.reduce((sum, item) => sum + item.precoTotal, 0);

  const handleProcessarPagamento = async () => {
    if (paymentMethod === 'cartao') {
      if (!cartaoData.numero || !cartaoData.titular || !cartaoData.validade || !cartaoData.cvv) {
        alert('Por favor, preencha todos os dados do cartão');
        return;
      }
    }

    setProcessando(true);
    setTimeout(() => {
      try {
        // Simular processamento de pagamento
        // Gerar passagens a partir dos itens do carrinho
        const passagens = compraItens.flatMap((item) =>
          item.passageiros.map((p) => ({
            id: `PSG-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            vooId: item.voo.id,
            viajante: {
              id: `viajante-${p.id}`,
              nomeCompleto: p.nome,
              cpf: '000.000.000-00',
              email: 'viajante@pousar.com',
              telefone: '(11) 99999-9999',
              endereco: 'Rua Viagem, 123',
              dataNascimento: '1990-01-01',
            },
            numeroAssento: p.assentoSelecionado || 'N/A',
            status: 'Confirmada' as const,
            dataCompra: new Date().toISOString(),
            classeViagem: item.classeViagem,
            bagagemInclusa: true,
            precoTotal: item.precoTotal / item.passageiros.length,
          }))
        );
        
        finalizarCompra(passagens);
        
        // Gerar número de confirmação
        const confirmation = `PSR-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        setNumeroConfirmacao(confirmation);
        setCompraRealizada(true);
      } catch (_error) {
        alert('Erro ao processar pagamento');
      } finally {
        setProcessando(false);
      }
    }, 2000);
  };

  if (compraRealizada) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl p-8 text-center border-2 border-green-200 shadow-lg">
            <CheckCircle size={80} className="mx-auto mb-4 text-green-600" />
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Compra Realizada com Sucesso!</h2>
            <p className="text-gray-600 mb-6">
              Suas passagens foram confirmadas. Verifique seu email para mais detalhes.
            </p>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">Número de Confirmação:</p>
              <p className="text-xl font-bold text-sky-600">{numeroConfirmacao}</p>
            </div>

            <div className="space-y-2 mb-6">
              {compraItens.map((item) => {
                const origem = obterAeroportoPorId(item.voo.aeroportoOrigemId);
                const destino = obterAeroportoPorId(item.voo.aeroportoDestinoId);
                return (
                  <div
                    key={item.id}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="text-left">
                      <p className="font-bold text-gray-800">
                        {origem?.codigoIata} → {destino?.codigoIata}
                      </p>
                      <p className="text-sm text-gray-600">
                        {item.passageiros.length} passageiro(s) · {item.classeViagem}
                      </p>
                    </div>
                    <p className="font-bold text-gray-800">
                      R$ {item.precoTotal.toLocaleString('pt-BR')}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="border-t-2 border-gray-200 pt-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">R$ {totalAmount.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Taxas:</span>
                <span className="font-medium">R$ 0,00</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold text-sky-600">
                <span>Total:</span>
                <span>R$ {totalAmount.toLocaleString('pt-BR')}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate('/minhas-viagens')}
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-lg transition"
              >
                Ver Minhas Viagens
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sky-600 hover:text-sky-700 mb-6 font-medium"
        >
          <ChevronLeft size={20} />
          Voltar
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Resumo do Pedido</h2>
              <div className="space-y-3">
                {compraItens.map((item) => {
                  const origem = obterAeroportoPorId(item.voo.aeroportoOrigemId);
                  const destino = obterAeroportoPorId(item.voo.aeroportoDestinoId);
                  const companhia = obterCompanhiaPorId(item.voo.companhiaId);

                  return (
                    <div key={item.id} className="flex justify-between items-start p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">
                          {origem?.codigoIata} → {destino?.codigoIata}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">{companhia?.nome}</p>
                        <div className="mt-2 text-xs text-gray-600 space-y-1">
                          {item.passageiros.map((p) => (
                            <div key={p.id}>
                              👤 {p.nome} (Assento: {p.assentoSelecionado})
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 mt-2">
                          Classe: {item.classeViagem}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sky-600">
                          R$ {item.precoTotal.toLocaleString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Forma de Pagamento</h2>

              <div className="space-y-3 mb-6">
                {/* Credit Card Option */}
                <label className="flex items-start gap-4 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                  style={{ borderColor: paymentMethod === 'cartao' ? '#0284c7' : undefined, backgroundColor: paymentMethod === 'cartao' ? '#e0f2fe' : undefined }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cartao"
                    checked={paymentMethod === 'cartao'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'cartao' | 'pix')}
                    className="w-4 h-4 mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-bold text-gray-800">
                      <CreditCard size={18} />
                      Cartão de Crédito
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Visa, Mastercard, Elo</p>
                  </div>
                </label>

                {/* PIX Option */}
                <label className="flex items-start gap-4 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                  style={{ borderColor: paymentMethod === 'pix' ? '#0284c7' : undefined, backgroundColor: paymentMethod === 'pix' ? '#e0f2fe' : undefined }}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={paymentMethod === 'pix'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'cartao' | 'pix')}
                    className="w-4 h-4 mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-bold text-gray-800">
                      <Smartphone size={18} />
                      PIX Instantâneo
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Transferência bancária instantânea</p>
                  </div>
                </label>
              </div>

              {/* Credit Card Form */}
              {paymentMethod === 'cartao' && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      value={cartaoData.numero}
                      onChange={(e) => setCartaoData({ ...cartaoData, numero: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Titular
                    </label>
                    <input
                      type="text"
                      value={cartaoData.titular}
                      onChange={(e) => setCartaoData({ ...cartaoData, titular: e.target.value.toUpperCase() })}
                      placeholder="JOÃO DA SILVA"
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Validade
                      </label>
                      <input
                        type="text"
                        value={cartaoData.validade}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          if (value.length >= 2) {
                            setCartaoData({ ...cartaoData, validade: `${value.slice(0, 2)}/${value.slice(2, 4)}` });
                          } else {
                            setCartaoData({ ...cartaoData, validade: value });
                          }
                        }}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={cartaoData.cvv}
                        onChange={(e) => setCartaoData({ ...cartaoData, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                        placeholder="000"
                        maxLength={3}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-sky-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PIX Info */}
              {paymentMethod === 'pix' && (
                <div className="space-y-4 bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
                  <div className="flex items-start gap-3">
                    <Banknote size={24} className="text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-gray-800">PIX Instantâneo</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Você será redirecionado para seu banco para confirmar a transferência PIX. Nenhum dado será compartilhado conosco.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200 sticky top-8">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Resumo do Pagamento</h2>

              <div className="space-y-3 pb-4 border-b border-gray-200 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">R$ {totalAmount.toLocaleString('pt-BR')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxas:</span>
                  <span className="font-medium">R$ 0,00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Desconto:</span>
                  <span className="font-medium text-green-600">- R$ 0,00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-gray-800">Total:</span>
                <span className="text-2xl font-bold text-sky-600">
                  R$ {totalAmount.toLocaleString('pt-BR')}
                </span>
              </div>

              <button
                onClick={handleProcessarPagamento}
                disabled={processando}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition"
              >
                {processando ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processando...
                  </span>
                ) : (
                  'Confirmar Pagamento'
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                ✓ Pagamento 100% seguro · Dados criptografados
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
