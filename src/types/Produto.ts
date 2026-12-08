import type { Produto } from '../types/produto';

const produtos: Produto[] = [
    {
        id: 1,
        nome: 'Pratos de Cerâmica Artesanal',
        descricaoCurta: 'Peças feitas à mão com acabamento delicado e tons naturais.',
        preco: 189,
        ativo: true,
        categoriaIds: [1],
    },
    {
        id: 2,
        nome: 'Caneca Aurora',
        descricaoCurta: 'Uma caneca exclusiva com formas orgânicas para deixar seus momentos mais especiais.',
        preco: 89,
        ativo: true,
        categoriaIds: [1],
    },
    {
        id: 3,
        nome: 'Bowls de Cerâmica',
        descricaoCurta: 'Design minimalista e acabamento artesanal para trazer delicadeza à sua mesa.',
        preco: 119,
        ativo: true,
        categoriaIds: [1],
    },
    {
        id: 4,
        nome: 'Vaso Serena',
        descricaoCurta: 'Um vaso de linhas suaves que combina com diferentes ambientes e decorações.',
        preco: 79,
        ativo: true,
        categoriaIds: [1],
    },
    {
        id: 5,
        nome: 'Jarra Terra',
        descricaoCurta: 'Cerâmica com tons terrosos e formato elegante para decorar ou servir.',
        preco: 139,
        ativo: true,
        categoriaIds: [1],
    },
    {
        id: 6,
        nome: 'Bule Jardim',
        descricaoCurta: 'Uma peça decorativa inspirada na natureza, com presença delicada e atemporal.',
        preco: 169,
        ativo: true,
        categoriaIds: [1],
    },
];

const produtoService = {
    async listar(): Promise<Produto[]> {
        return produtos;
    },
};

export default produtoService;