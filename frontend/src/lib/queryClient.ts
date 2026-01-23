import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: Infinity,
        },
        mutations: {
            retry: 1,
        },
    },
});

export default queryClient;
