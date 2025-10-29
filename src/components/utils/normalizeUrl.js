export default function  normalizeUrl (url) {
    if (!url) return url; // handle empty or undefined
    // Check if url starts with http:// or https:// (case-insensitive)
    if (!/^https?:\/\//i.test(url)) {
        return `https://${url}`;
    }
    return url;
}