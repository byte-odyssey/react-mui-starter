import axios from 'axios';

/** GET /api/greeting - Returns a greeting message */
export async function getGreeting(): Promise<string> {
    const response = await axios.get<{ message: string }>('/api/greeting');
    return response.data.message;
}
