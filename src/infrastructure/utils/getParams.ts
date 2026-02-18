export default function getParam(param: string | string[] | undefined, fallback?: string): string {
    if (Array.isArray(param)) return param[0] as string;
    if (typeof param === 'string') return param;
    if (fallback !== undefined) return fallback;
    throw new Error('Missing required route parameter');
}