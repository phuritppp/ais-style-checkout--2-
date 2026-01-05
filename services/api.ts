import { OrderSummary, Product } from '../types';

// Generic response wrapper matching the JSON structure
interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}

// Helper function to simulate realistic API calls
const fetchClient = async <T>(endpoint: string): Promise<T> => {
  // 1. Simulate Network Delay (0.5 - 1.5 seconds)
  const delay = Math.floor(Math.random() * 1000) + 500;
  await new Promise((resolve) => setTimeout(resolve, delay));

  try {
    // 2. Fetch data from local public/mocks folder
    // In a real project, change this URL to your environment variable e.g. process.env.REACT_APP_API_URL
    const response = await fetch(endpoint);

    // 3. Handle HTTP Errors
    if (!response.ok) {
      throw new Error(`HTTP Error! status: ${response.status}`);
    }

    // 4. Parse JSON
    const json: ApiResponse<T> = await response.json();

    // 5. Handle Business Logic Errors (e.g., status !== success)
    if (json.status !== 'success') {
      throw new Error(json.message || 'API responded with failure');
    }

    return json.data;
  } catch (error) {
    console.error(`API Call Failed [${endpoint}]:`, error);
    throw error; // Re-throw to be handled by the UI component
  }
};

export const OrderService = {
  // GET: /api/v1/orders/summary
  getOrderSummary: async (): Promise<OrderSummary> => {
    return fetchClient<OrderSummary>('/mocks/order-summary.json');
  },

  // GET: /api/v1/privileges/products
  getPrivilegeProducts: async (): Promise<Product[]> => {
    return fetchClient<Product[]>('/mocks/products.json');
  }
};