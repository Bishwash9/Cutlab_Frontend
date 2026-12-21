export const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://100.84.254.14:8080/api/v1'

export const apiClient = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('accessToken') || '';

    const headers = new Headers(options.headers || {});

    if (!(options.body instanceof FormData)) {
        headers.set('Content-Type', 'application/json');
    }

    const isAuthRequest = [
        '/auth/login',
        '/auth/refresh',
        '/auth/logout'
    ].includes(endpoint);

    if (token && !isAuthRequest) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const fetchOptions: RequestInit = {
        ...options,
        headers,
        credentials: 'include',
    }

    const url = `${BASE_URL}${endpoint}`;

    try {
        const response = await fetch(url, fetchOptions);

        //successfull response with no body like logout
        if (response.status === 204) {
            return {
                success: true,
                message: 'No content',
                httpStatus: 204,
            };
        }

        const data = await response.json();

        //check if the response indicates that the token has expired or is invalid
        const shouldRefresh = !isAuthRequest && (response.status === 401 || data?.errorCode === 'TOKEN_EXPIRED');


        //handle token expiration
        if (shouldRefresh) {
            const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
            });

            if(refreshRes.status === 401) {
                localStorage.removeItem('accessToken');

                if(window.location.pathname !== '/login') {
                    window.location.replace('/login');
                }

                return {
                    success: false,
                    message: 'Session expired, please login again.',
                    httpStatus: 401,
                    errorCode: 'TOKEN_EXPIRED',
                }
            }

            const refreshData = await refreshRes.json();

            if (refreshData?.success && refreshData.data?.accessToken) {
                const newToken = refreshData.data.accessToken;
                localStorage.setItem('accessToken', newToken);

                //update the authorization header with new token
                headers.set('Authorization', `Bearer ${newToken}`);
                //retry the original request
                const retryResponse = await fetch(url, fetchOptions);

                if(retryResponse.status === 204){
                    return {
                        success: true,
                        message: 'No content',
                        httpStatus: 204,
                    };
                }

                const retryData = await retryResponse.json();

                return {
                    ...retryData,
                    httpStatus: retryResponse.status,
                };
            } else {
                //if refresh failed'
                //call logout service
                localStorage.removeItem('accessToken');

                if(window.location.pathname !== '/login') {
                    window.location.replace('/login');
                }
                return {
                    success: false,
                    message: 'TOKEN_EXPIRED, Please login again.',
                    httpStatus: 401,
                    errorCode: 'TOKEN_EXPIRED',
                };


            }


        }
        return {
            ...data,
            httpStatus: response.status,
        }

    } catch (error) {
        console.error('API request error:', error);
        return {
            success: false,
            message: 'An error occurred while making the API request.',
            httpStatus: 500,
            errorCode: 'API_REQUEST_ERROR',
        };
    }
}