"use strict";
/**
 * EmbeddingService — Abstract interface for semantic embedding operations.
 * This abstraction allows the mock/local implementation to be replaced
 * with production LLM embedding APIs (OpenAI, Cohere, Vertex AI, etc.)
 * without changing any consuming code.
 *
 * IMPORTANT: The default implementation is a deterministic LOCAL/DEMO AI service.
 * All results from this service are labeled as DEMO AI generated.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.embeddingService = exports.LocalEmbeddingService = void 0;
exports.createEmbeddingService = createEmbeddingService;
/**
 * LocalEmbeddingService — Deterministic TF-IDF cosine similarity approximation.
 * Produces consistent results for the same inputs.
 * Clearly labeled as DEMO AI — not a real embedding model.
 */
class LocalEmbeddingService {
    constructor() {
        this.isDemo = true;
        this.providerName = 'Local Demo AI (TF-IDF Cosine Approximation)';
        this.dimensions = 64;
        // Cybersecurity domain vocabulary for deterministic embeddings
        this.vocabulary = [
            'security', 'cyber', 'network', 'linux', 'python', 'cloud', 'siem', 'docker',
            'kubernetes', 'devsecops', 'threat', 'detection', 'incident', 'response', 'forensics',
            'malware', 'vulnerability', 'penetration', 'testing', 'compliance', 'risk', 'identity',
            'access', 'management', 'encryption', 'cryptography', 'authentication', 'authorization',
            'monitoring', 'log', 'analysis', 'automation', 'scripting', 'container', 'orchestration',
            'zero', 'trust', 'sase', 'iam', 'pam', 'soc', 'analyst', 'engineer', 'architect',
            'firewall', 'vpn', 'intrusion', 'prevention', 'endpoint', 'application', 'web',
            'database', 'sql', 'protocol', 'operating', 'system', 'hardening', 'patch',
            'intelligence', 'assessment', 'audit', 'governance', 'framework', 'nist', 'iso'
        ];
    }
    generateEmbedding(text) {
        const normalized = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
        const words = normalized.split(/\s+/).filter(w => w.length > 2);
        // Build TF vector over vocabulary
        const tfVector = new Array(this.dimensions).fill(0);
        words.forEach(word => {
            this.vocabulary.forEach((vocabWord, idx) => {
                if (idx >= this.dimensions)
                    return;
                if (word === vocabWord || word.startsWith(vocabWord.substring(0, 4))) {
                    tfVector[idx] += 1;
                }
            });
            // Hash remaining dimensions for words not in vocabulary
            const hash = this.simpleHash(word);
            const dimIdx = (hash % (this.dimensions - this.vocabulary.length)) + this.vocabulary.length;
            if (dimIdx < this.dimensions) {
                tfVector[dimIdx] += 0.5;
            }
        });
        // Normalize to unit vector
        const magnitude = Math.sqrt(tfVector.reduce((sum, v) => sum + v * v, 0)) || 1;
        const vector = tfVector.map(v => v / magnitude);
        return Promise.resolve({ vector, dimensions: this.dimensions });
    }
    similarity(a, b) {
        if (a.dimensions !== b.dimensions)
            return 0;
        const dot = a.vector.reduce((sum, v, i) => sum + v * b.vector[i], 0);
        return Math.max(0, Math.min(1, dot));
    }
    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash);
    }
}
exports.LocalEmbeddingService = LocalEmbeddingService;
// Factory function — swap this to use real embedding provider
function createEmbeddingService() {
    // To use OpenAI: return new OpenAIEmbeddingService(process.env.OPENAI_API_KEY);
    // To use Cohere: return new CohereEmbeddingService(process.env.COHERE_API_KEY);
    return new LocalEmbeddingService();
}
exports.embeddingService = createEmbeddingService();
