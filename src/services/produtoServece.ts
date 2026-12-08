import type { Produto } from '../types/produto';

const API_URL = 'http://localhost:3000';

const produtoService = {
    
    async listar(): Promise<Produto[]> {
        const resposta = await fetch(`${API_URL}/produtos`);
        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtos');
        }
        return resposta.json();
    }
};

export default produtoService;