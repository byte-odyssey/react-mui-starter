import { http, HttpResponse } from 'msw';

export const handlers = [
    http.get('/api/greeting', () => {
        return HttpResponse.json({ message: "Let's Go" });
    }),
];
