import { apiClient } from '../config/api'

export const productService = {
    getProducts: async () => {
        try {
            const response = await apiClient('/admin/products', {
                method: 'GET',
            });

            return response.data;

        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to fetch products. Please try again.');
        }


    },
    getProductById: async (productId: string) => {
        try {
            const response = await apiClient(`/admin/products/${productId}`, {
                method: 'GET',
            });


            return response.data;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to fetch product. Please try again.');
        }

    },
    createProduct: async (productData: any) => {
        try {
            const response = await apiClient('/admin/products', {
                method: 'POST',
                body: JSON.stringify(productData),
            });
            return response.data;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to create product. Please try again.');
        }

    },
    updateProduct: async (prouductId: string, productData: any) => {
        try {
            const response = await apiClient(`/admin/products/${prouductId}`, {
                method: 'PUT',
                body: JSON.stringify(productData),
            });
            return response.data;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to update product. Please try again.');
        }
    },
    deleteProduct: async (productId: string) => {
        try {
            const response = await apiClient(`/admin/products/${productId}`, {
                method: 'DELETE',
            });
            return response.data;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to delete product. Please try again.');
        }
    },
    //fetch product dropdown
    getProductDropdown: async () => {
        try {
            const response = await apiClient('/admin/products/dropdown', {
                method: 'GET',
            });

            return response.data;
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : 'Unable to fetch product dropdown. Please try again.');
        }
    }

}