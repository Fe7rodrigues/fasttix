/**
 * URL base da API. Em um ambiente real, isso deve vir de variáveis de ambiente (.env).
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

/**
 * Interface padronizada para erros da API.
 */
export interface ApiError {
  message: string;
  statusCode: number;
}

/**
 * Função base para requisições HTTP utilizando Fetch API.
 */
export async function fetchClient<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    // Aqui seria adicionado o token de autorização futuramente:
    // 'Authorization': `Bearer ${token}`
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options?.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      // Tenta extrair a mensagem de erro do corpo da resposta, se existir
      const errorBody = await response.json().catch(() => ({}));
      const errorMessage = errorBody.message || `Erro HTTP: ${response.status}`;
      
      const error: ApiError = {
        message: errorMessage,
        statusCode: response.status,
      };
      
      throw error;
    }

    // Retorna o corpo da resposta parseado como JSON
    return await response.json() as T;
    
  } catch (error) {
    // Tratamento de erros de rede (ex: servidor fora do ar) ou erros lançados acima
    if ((error as ApiError).statusCode) {
      throw error;
    }
    
    throw {
      message: 'Falha na conexão com o servidor. Verifique sua internet.',
      statusCode: 500,
    } as ApiError;
  }
}