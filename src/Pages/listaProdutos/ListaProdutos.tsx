import './ListaProdutos.css'
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Produto } from '../../types/Produto'
import produtoService from '../../services/produtoServece';

const ceramicas = [
    { nome: 'Pratos de Cerâmica Artesanal', descricao: 'Peças feitas à mão com acabamento delicado e tons naturais.', preco: 189 },
    { nome: 'Caneca Aurora', descricao: 'Uma caneca exclusiva com formas orgânicas para deixar seus momentos mais especiais.', preco: 89 },
    { nome: 'Bowls de Cerâmica', descricao: 'Design minimalista e acabamento artesanal para trazer delicadeza à sua mesa.', preco: 119 },
    { nome: 'Vaso Serena', descricao: 'Um vaso de linhas suaves que combina com diferentes ambientes e decorações.', preco: 79 },
    { nome: 'Jarra Terra', descricao: 'Cerâmica com tons terrosos e formato elegante para decorar ou servir.', preco: 139 },
    { nome: 'Bule Jardim', descricao: 'Uma peça decorativa inspirada na natureza, com presença delicada e atemporal.', preco: 169 },
];

function ListaProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [parametros] = useSearchParams();
    const busca = (parametros.get('q') ?? '').toLocaleLowerCase('pt-br');
    const categoria = Number(parametros.get('categoria'));

    useEffect(() => {
        produtoService.listar()
            .then(lista => setProdutos(lista))
            .catch(() => setErro('Não foi possível carregar os produtos!'))
            .finally(() => setCarregando(false));
    }, []);

    // troca nome, descrição e preço pelos de cerâmica, sem alterar o JSON
    const lista = produtos.map((produto, i) => ({
        ...produto,
        nome: ceramicas[i]?.nome ?? produto.nome,
        descricaoCurta: ceramicas[i]?.descricao ?? produto.descricaoCurta,
        preco: ceramicas[i]?.preco ?? 0,
    }));

    const visiveis = lista.filter(produto =>
        produto.ativo &&
        (!categoria || produto.categoriaIds.includes(categoria)) &&
        (!busca || `${produto.nome} ${produto.descricaoCurta}`
            .toLocaleLowerCase('pt-br')
            .includes(busca))
    );

    return (
        <>
            <main>
                <div className="catalogo">
                    <h2>Nosso Catálogo</h2>
                    <div className="divisor-dourado"></div>
                    <p>
                        Peças únicas feita a mão para transformar
                        seu cotidiano em momentos especiais.
                    </p>
                </div>

                <div className="produtos">
                    {carregando && <p>Carregando produtos...</p>}
                    {erro && <p>{erro}</p>}
                    {!carregando && !erro && visiveis.length === 0 && <p>Nenhum produto encontrado.</p>}

                    {visiveis.map(produto => (
                        <article className="produto" key={produto.id}>
                            <h2>{produto.nome}</h2>
                            <p>{produto.descricaoCurta}</p>
                            <span className="preco">
                                Preço: {produto.preco.toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </span>
                            <a
                                href={`https://wa.me/5511098567?text=${encodeURIComponent(`Olá! Quero pedir: ${produto.nome}`)}`}
                                className="btn-pedido">
                                Fazer pedido
                            </a>
                        </article>
                    ))}
                </div>
            </main>
        </>
    );
}

export default ListaProdutos;