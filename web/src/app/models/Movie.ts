import { StreamingChannel } from "./StreamingChannel";

export interface Movie {
    id: number;
    title: string;
    subtitle?: string;
    director: string;
    description: string;
    streaming_channel?: number | null;
}
